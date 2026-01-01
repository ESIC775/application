import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProjectById } from "../services/api";
import { useAuth } from "../components/AuthContext";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getProjectById(id, user.token);
        setProject(data);
      } catch (err) {
        setError(err.message);
      }
    };

    if (user && id) {
      fetchProject();
    }
  }, [user, id]);

  const handleDownloadPDF = () => {
    if (!project) return;

    const doc = new jsPDF();
    doc.text(`Project Summary: ${project.title}`, 14, 20);
    doc.setFontSize(11);
    doc.text(`Client: ${project.client?.name || 'N/A'}`, 14, 30);
    doc.text(`Status: ${project.status}`, 14, 38);
    doc.text(`Description: ${project.description}`, 14, 46);

    // Steps
    if (project.steps && project.steps.length > 0) {
        doc.text("Steps:", 14, 58);
        autoTable(doc, {
            startY: 62,
            head: [['Step']],
            body: project.steps.map(s => [s]),
        });
    }

    // Invoices
    if (project.invoices && project.invoices.length > 0) {
        let finalY = doc.lastAutoTable.finalY + 10 || 60;
        doc.text("Invoices:", 14, finalY);
        autoTable(doc, {
            startY: finalY + 4,
            head: [['Title', 'Amount', 'Status', 'Date']],
            body: project.invoices.map(inv => [inv.title, `$${inv.amount}`, inv.status, new Date(inv.issuedAt).toLocaleDateString()]),
        });
    }

    doc.save(`${project.title}_summary.pdf`);
  };

  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!project) return <div className="p-6">Loading...</div>;

  const steps = project.steps || [];
  const currentStepIndex = project.currentStep || 0;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
          <div className="flex gap-2">
            <button
                onClick={handleDownloadPDF}
                className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded font-medium text-sm"
            >
                Download Summary
            </button>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold capitalize flex items-center">
              {project.status.replace("_", " ")}
            </span>
          </div>
        </div>
        <p className="text-gray-700 mb-8">{project.description}</p>
        
        {project.deadline && (
            <div className="mb-6 p-3 bg-yellow-50 border border-yellow-200 rounded text-yellow-800 text-sm">
                <strong>Deadline:</strong> {new Date(project.deadline).toLocaleDateString()}
            </div>
        )}

        {/* Progress Bar */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Project Progress</h3>
          <div className="relative">
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
              <div
                style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500 transition-all duration-500"
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              {steps.map((step, index) => (
                <span
                  key={index}
                  className={`${index <= currentStepIndex ? "text-blue-600 font-bold" : ""}`}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Deliverables */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">
            Deliverables
          </h3>
          {project.deliverables && project.deliverables.length > 0 ? (
            <ul className="space-y-3">
              {project.deliverables.map((file) => (
                <li key={file._id} className="flex justify-between items-center">
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-3 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      ></path>
                    </svg>
                    <span className="text-gray-700">{file.title}</span>
                  </div>
                  <a
                    href={file.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                  >
                    Download
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No deliverables yet.</p>
          )}
        </div>

        {/* Invoices */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">
            Invoices
          </h3>
          {project.invoices && project.invoices.length > 0 ? (
            <ul className="space-y-3">
              {project.invoices.map((inv) => (
                <li key={inv._id} className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-gray-700">{inv.title}</div>
                    <div className="text-sm text-gray-500">
                      ${inv.amount} - {new Date(inv.issuedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold uppercase ${
                        inv.status === "paid"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {inv.status}
                    </span>
                    <a
                      href={inv.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                    >
                      View
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No invoices yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
