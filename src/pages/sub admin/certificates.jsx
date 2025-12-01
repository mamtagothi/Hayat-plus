import { useState } from "react";
import Loader from "../../components/Loader";
import useBirthCertificateVM from "../../viewmodels/super admin/useBithCertificateVM.js";
import useDeathCertificateVM from "../../viewmodels/super admin/useDeathCertificateVM.js";
import useExpenditureCertificateVM from "../../viewmodels/super admin/useExoenditureCertificateVM.js";
import useMedicalCertificateVM from "../../viewmodels/super admin/useMedicalCertificateVM.js";
import useReferCertificateVM from "../../viewmodels/super admin/useReferCertificateVM.js";

// Icons
import { Baby, HeartOff, Receipt, Stethoscope, Send } from "lucide-react";
import Birth from "../../components/superadmin/certificate/birth/birth.jsx";
import Death from "../../components/superadmin/certificate/death/death.jsx";
import Expenditure from "../../components/superadmin/certificate/expenditure/expenditure.jsx";
import Medical from "../../components/superadmin/certificate/medical/medical.jsx";
import Refer from "../../components/superadmin/certificate/refer/refer.jsx";

function Certificate() {
  const { allBirth, isLoading: birthLoading } = useBirthCertificateVM();
  const { allDeath, isLoading: deathLoading } = useDeathCertificateVM();
  const { allExpenditure, isLoading: expenditureLoading } = useExpenditureCertificateVM();
  const { allMedical, isLoading: medicalLoading } = useMedicalCertificateVM();
  const { allRefer, isLoading: referLoading } = useReferCertificateVM();
  const [view, setView] = useState("all");

  if (
    birthLoading ||
    deathLoading ||
    expenditureLoading ||
    medicalLoading ||
    referLoading
  ) {
    return <Loader />;
  }

  // 🔥 Dynamic card data — easily extendable

  const cards = [
    {
      title: "Total Birth Certificates",
      count: allBirth.length,
      icon: <Baby className="w-6 h-6 text-blue-500" />,
      view: "birth",
    },
    {
      title: "Total Death Certificates",
      count: allDeath.length,
      icon: <HeartOff className="w-6 h-6 text-red-500" />,
      view: "death",
    },
    {
      title: "Total Expenditure Certificates",
      count: allExpenditure.length,
      icon: <Receipt className="w-6 h-6 text-green-500" />,
      view: "expenditure",
    },
    {
      title: "Total Medical Certificates",
      count: allMedical.length,
      icon: <Stethoscope className="w-6 h-6 text-purple-500" />,
      view: "medical",
    },
    {
      title: "Total Refer Certificates",
      count: allRefer.length,
      icon: <Send className="w-6 h-6 text-indigo-500" />,
      view: "refer",
    },
  ];

  const onBack = () => {
    setView("all");
  };

  if (view === "birth") {
    return <Birth onBack={onBack} />;
  }

  if (view === "death") {
    return <Death onBack={onBack} />;
  }

  if (view === "expenditure") {
    return <Expenditure onBack={onBack} />;
  }

  if (view === "medical") {
    return <Medical onBack={onBack} />;
  }

  if (view === "refer") {
    return <Refer onBack={onBack} />;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Certificate Section
      </h1>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => setView(card.view)}
            className="cursor-pointer bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:bg-gray-50 flex flex-col items-center text-center"
          >
            {/* Icon */}
            <div className="mb-3">{card.icon}</div>
            {/* Title */}
            <h2 className="text-sm font-medium text-gray-700 mb-1">{card.title}</h2>
            {/* Count */}
            <p className="text-xl font-bold text-blue-700">{card.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certificate;