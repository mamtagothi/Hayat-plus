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
import { ClipboardList, History } from "lucide-react";
import PastHistory from "../../components/superadmin/suggestion/past history/history";
import Opinion from "../../components/superadmin/suggestion/opinion/opinion.jsx";
import Diagonsis from "../../components/superadmin/suggestion/diagnosis/diagnosis.jsx";
import PersonalHo from "../../components/superadmin/suggestion/personal ho/personalHo.jsx";
import Diet from "../../components/superadmin/suggestion/diet/diet.jsx";
import IpdServices from "../../components/superadmin/suggestion/ipd service/ipdServices.jsx";
import ServicesList from "../../views/super-admin/ServicesList.jsx";
import {
  MessageSquareQuote,
  Stethoscope,
  UserCog,
  Apple,
  Hospital,
  Building,
} from "lucide-react";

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
    icon: <MessageSquareQuote />,
    view: "opinion",
  },
  {
    title: "Total Complaints",
    count: allComplaints.length,
    icon: <ClipboardList />,
    view: "complaints",
  },
  {
    title: "Total Past History",
    count: allHistory.length,
    icon: <History />,
    view: "history",
  },
  {
    title: "Total Diagnosis",
    count: diagnosisList.length,
    icon: <Stethoscope />,
    view: "diagnosis",
  },
  {
    title: "Total Personal HO",
    count: allPersonalHo.length,
    icon: <UserCog />,
    view: "ho",
  },
  {
    title: "Total Diet",
    count: allDietSuggestion.length,
    icon: <Apple />,
    view: "diet",
  },
  {
    title: "Total IPD Services",
    count: hospital_services.length,
    icon: <Hospital />,
    view: "ipd",
  },
  {
    title: "Total OPD Services",
    count: hospital_services.length,
    icon: <Building />,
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
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Suggestion Section
      </h1>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => setView(card.view)}
            className="cursor-pointer bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:bg-gray-50"
          >
            {/* Icon */} <div className="mb-3">{card.icon}</div>
            {/* Title */}
            <h2 className="text-sm font-medium text-gray-700">{card.title}</h2>
            {/* Count */}
            <p className="text-xl font-bold text-blue-700 mt-1">{card.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suggestion;
