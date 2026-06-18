import React, { useEffect, useState } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { FileText, User as UserIcon, Download } from 'lucide-react';
import { exportElementToPDF } from '../lib/pdf';

export default function TeacherDashboard() {
  const { userData, loading } = useAuth();
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loading || userData?.role !== 'teacher') return;
    
    const fetchSubmissions = async () => {
      try {
        const q = query(collection(db, 'submissions'));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setSubmissions(data);
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchSubmissions();
  }, [userData, loading]);

  if (loading) return <div className="p-10 font-sans">Loading...</div>;

  if (userData?.role !== 'teacher') {
    return <div className="p-10 font-sans text-red-500">Access denied. Teacher only.</div>;
  }

  return (
    <div className="p-10 flex flex-col gap-6 w-full max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-serif text-3xl font-black text-[#1A1A1A]">Teacher Dashboard</h1>
          <p className="font-sans text-xs uppercase tracking-widest text-gray-500 mt-2">Monitor Student Submissions</p>
        </div>
        <button
          onClick={() => exportElementToPDF('dashboard-content', 'Teacher_Dashboard_Report')}
          className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#C44D32] transition-colors"
        >
          <Download className="w-4 h-4" /> Export Report to PDF
        </button>
      </div>

      {error && <div className="text-red-500 font-sans bg-red-50 p-4 border border-red-200">{error}</div>}

      <div id="dashboard-content" className="bg-white border-2 border-[#1A1A1A] shadow-[4px_4px_0_0_#1A1A1A] p-6">
        <h2 className="font-serif text-xl font-bold mb-6">Recent Submissions</h2>
        {submissions.length === 0 ? (
          <p className="font-sans text-sm text-gray-500">No submissions found.</p>
        ) : (
          <div className="space-y-4">
            {submissions.map((sub, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-200 bg-gray-50 hover:bg-white transition-colors">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center w-full">
                    <span className="font-serif font-bold text-lg">{sub.assignmentTitle}</span>
                  </div>
                  <div className="flex items-center gap-3 font-sans text-xs text-gray-500 mt-1">
                    <span className="flex items-center gap-1"><UserIcon className="w-3 h-3" /> {sub.studentEmail}</span>
                    <span>•</span>
                    <span>{new Date(sub.createdAt?.toDate?.() || sub.createdAt).toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="mt-4 sm:mt-0 max-w-sm w-full bg-white border border-gray-200 p-3 text-xs font-sans whitespace-pre-wrap max-h-32 overflow-y-auto">
                  {Object.entries(sub.payload).map(([k, v]) => (
                     <div key={k} className="mb-2"><strong>{k}:</strong> {String(v)}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
