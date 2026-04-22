import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function WeeklyPlan() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Grab the data passed from the form
  const { schedule, examName, daysRemaining } = location.state || { schedule: [], examName: 'Exam', daysRemaining: 7 };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backBtn}>← Back to Editor</button>
        <h1 style={styles.title}>Daily {examName} Roadmap</h1>
        <p style={styles.subtitle}>Targeting your goals for the next 7 days</p>
      </div>
      
      <div style={styles.grid}>
        {days.map((day) => (
          <div key={day} style={styles.dayCard}>
            <div style={styles.dayHeader}>
              <h3 style={styles.dayTitle}>{day}</h3>
            </div>
            <div style={styles.taskList}>
              {schedule.map((topic, idx) => {
                // MATH: Divide total hours for that topic by total days left
                const dailyTarget = (topic.hoursNeeded / daysRemaining).toFixed(1);
                
                return (
                  <div key={idx} style={styles.taskItem}>
                    <span style={styles.topicName}>{topic.name}</span>
                    <span style={styles.hours}>{dailyTarget} hrs</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div style={styles.footer}>
        <p>* Consistent effort of these hours daily will complete your syllabus by the exam date.</p>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '40px', backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui' },
  header: { maxWidth: '1200px', margin: '0 auto 30px auto', textAlign: 'center' },
  backBtn: { position: 'absolute', left: '40px', top: '40px', padding: '8px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: 'white', cursor: 'pointer' },
  title: { fontSize: '32px', color: '#1e293b', marginBottom: '5px' },
  subtitle: { color: '#64748b', fontSize: '16px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' },
  dayCard: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', overflow: 'hidden', border: '1px solid #e2e8f0' },
  dayHeader: { backgroundColor: '#f8fafc', padding: '10px 15px', borderBottom: '1px solid #e2e8f0' },
  dayTitle: { margin: 0, fontSize: '15px', color: '#475569', fontWeight: 'bold' },
  taskList: { padding: '15px' },
  taskItem: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9' },
  topicName: { color: '#334155', fontSize: '14px' },
  hours: { fontWeight: 'bold', color: '#2563eb', fontSize: '13px', backgroundColor: '#eff6ff', padding: '2px 8px', borderRadius: '6px' },
  footer: { textAlign: 'center', marginTop: '40px', color: '#94a3b8', fontSize: '14px' }
};

export default WeeklyPlan;