import { useState } from "react";
import Loader from "../../components/Loader";
import useComplaintVM from "../../viewmodels/sub admin/useComplaintVM";
import useHistoryVM from "../../viewmodels/sub admin/useHIstoryVM";
import Complaint from "../../components/superadmin/suggestion/complaint/complaint";
import useOpinionVM from "../../viewmodels/sub admin/useOpinionVM.js";
import useDiagnosisVM from "../../viewmodels/sub admin/useDiagnosisVM.js";
import usePersonalHoVm from "../../viewmodels/sub admin/usePersonalHoVM.js";
import useDietSuggestionVM from "../../viewmodels/sub admin/useDietVM.js";
import useHospitalServiceVM from "../../viewmodels/sub admin/useHospitalServiceVM.js";

// Icons
import { ClipboardList, History, ArrowRight } from "lucide-react";
import PastHistory from "../../components/superadmin/suggestion/past history/history";
import Opinion from "../../components/superadmin/suggestion/opinion/opinion.jsx";
import Diagonsis from "../../components/superadmin/suggestion/diagnosis/diagnosis.jsx";
import PersonalHo from "../../components/superadmin/suggestion/personal ho/personalHo.jsx";
import Diet from "../../components/superadmin/suggestion/diet/diet.jsx";
import IpdServices from "../../components/superadmin/suggestion/ipd service/ipdServices.jsx";
import ServicesList from "../../views/super-admin/ServicesList.jsx";

function Suggestion() {
  const { allComplaints, isLoading } = useComplaintVM();
  const { allHistory, isLoading: historyLoading } = useHistoryVM();
  const { allOpinion, loading } = useOpinionVM();
  const { diagnosisList, isLoading: diagnosisLoading } = useDiagnosisVM();
  const { allPersonalHo, isLoading: personalHoLoadung } = usePersonalHoVm();
  const { allDietSuggestion, isLoading: deitLoading } = useDietSuggestionVM();
  const { hospital_services, isLoading: hospitalLoading } =
    useHospitalServiceVM();
  const [view, setView] = useState("all");

  if (
    isLoading ||
    historyLoading ||
    loading ||
    diagnosisLoading ||
    personalHoLoadung ||
    deitLoading ||
    hospitalLoading
  ) {
    return <Loader />;
  }

  // 🔥 Dynamic card data — easily extendable
  const cards = [
    {
      title: "Total Opinion",
      count: allOpinion.length,
      icon: <History size={28} className="text-white" />,
      bg: "from-red-500 to-red-600",
      view: "opinion",
    },
    {
      title: "Total Complaints",
      count: allComplaints.length,
      icon: <ClipboardList size={28} className="text-white" />,
      bg: "from-blue-500 to-blue-600",
      view: "complaints",
    },
    {
      title: "Total Past History",
      count: allHistory.length,
      icon: <History size={28} className="text-white" />,
      bg: "from-purple-500 to-purple-600",
      view: "history",
    },
    {
      title: "Total Diagonsis",
      count: diagnosisList.length,
      icon: <History size={28} className="text-white" />,
      bg: "from-green-500 to-green-600",
      view: "diagnosis",
    },
    {
      title: "Total Personal HO",
      count: allPersonalHo.length,
      icon: <History size={28} className="text-white" />,
      bg: "from-yellow-500 to-yellow-600",
      view: "ho",
    },
    {
      title: "Total diet",
      count: allDietSuggestion.length,
      icon: <History size={28} className="text-white" />,
      bg: "from-pink-500 to-pink-600",
      view: "deit",
    },
    {
      title: "Total ipd services",
      count: hospital_services.length,
      icon: <History size={28} className="text-white" />,
      bg: "from-orange-500 to-orange-600",
      view: "ipd",
    },
    {
      title: "Total opd services",
      count: hospital_services.length,
      icon: <History size={28} className="text-white" />,
      bg: "from-red-700 to-red-800",
      view: "opd",
    },
  ];

  const onBack = () => {
    setView("all");
  };

  if (view === "complaints") {
    return <Complaint onBack={onBack} />;
  }

  if (view === "history") {
    return <PastHistory onBack={onBack} />;
  }

  if (view === "opinion") {
    return <Opinion onBack={onBack} />;
  }

  if (view === "diagnosis") {
    return <Diagonsis onBack={onBack} />;
  }

  if (view === "ho") {
    return <PersonalHo onBack={onBack} />;
  }

  if (view === "deit") {
    return <Diet onBack={onBack} />;
  }

  if (view == "ipd") {
    return <IpdServices onBack={onBack} />;
  }

  if (view === "opd") {
    return <ServicesList onBack={onBack} />;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800 tracking-wide">
        Suggestion Section
      </h1>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => setView(card.view)}
            className={`cursor-pointer bg-gradient-to-br ${card.bg} text-white rounded-xl shadow-md p-3 relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
          >
            {/* Icon */} <div className="mb-3">{card.icon}</div>
            {/* Title */}
            <h2 className="text-xl font-semibold opacity-90">{card.title}</h2>
            {/* Count */}
            <p className="text-2xl font-bold mt-1">{card.count}</p>
            {/* Arrow */}
            <div className="absolute right-3 bottom-3 opacity-80">
              <ArrowRight size={18} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suggestion;
