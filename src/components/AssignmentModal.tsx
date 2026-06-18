import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { exportElementToPDF } from '../lib/pdf';

interface AssignmentModalProps {
  assignment: any;
  onClose: () => void;
}

export default function AssignmentModal({ assignment, onClose }: AssignmentModalProps) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!user) {
      alert("Please login first to submit assignments.");
      return;
    }
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'submissions'), {
        studentId: user.uid,
        studentEmail: user.email || 'unknown',
        assignmentId: assignment.id.toString(),
        assignmentTitle: assignment.title,
        payload: { content },
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      setTimeout(() => onClose(), 2000);
    } catch (e: any) {
      alert("Error submitting: " + e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        id="assignment-modal"
        className="w-full max-w-2xl bg-white border-2 border-[#1A1A1A] p-6 shadow-[8px_8px_0_0_#1A1A1A] max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-serif text-2xl font-black">{assignment.title}</h2>
          <div className="flex items-center gap-2">
            <button
               onClick={() => exportElementToPDF('assignment-modal', `Assignment_${assignment.title}`)}
               className="p-2 hover:bg-gray-100 transition-colors title='Export to PDF'"
            >
              <Download className="w-5 h-5 text-[#C44D32]" />
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="mb-6 font-sans text-sm text-gray-700 leading-relaxed p-4 bg-yellow-50 border border-yellow-200">
          <strong>Instructions: </strong>
          {assignment.description}
        </div>

        {success ? (
          <div className="p-8 text-center bg-green-50 border border-green-200 text-green-800 font-sans font-bold">
            Assignment submitted successfully!
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your answer, create a timeline, or build a concept map text representation here..."
              className="w-full h-48 border-2 border-[#1A1A1A] p-4 font-sans text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#C44D32] transition-shadow disabled:opacity-50"
              disabled={submitting}
            />
            <div className="flex justify-between items-center mt-2">
              <span className="font-sans text-xs text-gray-500">
                {!user ? "🔒 Login to submit your work" : "You are logged in."}
              </span>
              <button 
                onClick={handleSubmit}
                disabled={submitting || !user || !content.trim()}
                className="bg-[#1A1A1A] text-white px-8 py-3 font-sans text-xs font-bold tracking-widest uppercase hover:bg-[#C44D32] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit Interactive Form'}
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
