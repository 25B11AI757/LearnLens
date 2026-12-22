
import React, { useState } from 'react';
import {
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  CalendarDays,
  Target
} from 'lucide-react';

import Risk from '../components/Risk';

export default function RiskAlerts({ students = [] }) {

  const [open, O] = useState(students[0]?.id);
  const [planOpen, setPlanOpen] = useState('');
  const [addedPlans, setAddedPlans] = useState([]);

  const rows = students.filter(s => s.risk !== 'LOW');

  const togglePlan = (id) => {
    setPlanOpen(planOpen === id ? '' : id);
  };

  const addPlan = (id) => {
    setAddedPlans(prev =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  return (
    <>
      <div className="pagehead">
        <div>
          <h2>Early-warning queue</h2>
          <p>
            Understand the signals behind each alert before choosing support.
          </p>
        </div>

        <span className="counter">
          <AlertTriangle size={15} />
          {rows.length} active alerts
        </span>
      </div>

      <div className="notice">
        <Info />
        <div>
          <b>Teacher-in-the-loop by design</b>
          <p>
            Risk levels are screening signals, not labels or final decisions.
            Review context before action.
          </p>
        </div>
      </div>

      {rows.map(s => (
        <section className="panel alert" key={s.id}>

          <button
            className="alerthead"
            onClick={() => O(open === s.id ? '' : s.id)}
          >
            <b>
              {s.name}
              <small>
                {s.id} · {s.cls} · {s.subject}
              </small>
            </b>

            <span>{s.skill}</span>

            <Risk level={s.risk} />

            <ChevronDown />
          </button>

          {open === s.id && (
            <div className="alertbody">

              <div>
                <small>WHY THIS ALERT APPEARED</small>

                <p>{s.reason}</p>

                <div className="chips">
                  <span>Latest score: {s.score}%</span>
                  <span>Completion: {s.completion}%</span>
                  <span>Trend: {s.trend}</span>
                </div>
              </div>

              <div className="recommend">

                <small>SUGGESTED TEACHER ACTION</small>

                <p>{s.action}</p>

                <button
                  className="primary small"
                  onClick={() => togglePlan(s.id)}
                >
                  <CalendarDays size={14} />

                  {planOpen === s.id
                    ? 'Hide Intervention Plan'
                    : 'View Intervention Plan'}

                  {planOpen === s.id
                    ? <ChevronUp size={14} />
                    : <ChevronDown size={14} />}
                </button>

                {planOpen === s.id && (
                  <div className="intervention-plan">

                    <h3>Intervention Plan</h3>

                    <p className="plan-student">
                      {s.name} · {s.subject} · {s.skill}
                    </p>

                    <div className="plan-objective">
                      <small>LEARNING OBJECTIVE</small>

                      <p>
                        Improve understanding of {s.skill}
                        through concept revision, visual learning
                        and guided practice.
                      </p>
                    </div>

                    <div className="plan-target">
                      <div>
                        <Target size={18} />
                        <b>Learning target</b>
                      </div>

                      <p>
                        Current score: {s.score}%
                      </p>

                      <strong>Target score: 70%</strong>
                    </div>

                    <h4>10-DAY ACTION PLAN</h4>

                    <div className="plan-step">
                      <b>Day 1–2: Identify learning gaps</b>
                      <p>
                        Review basic concepts and identify
                        topics where the student needs support.
                      </p>
                    </div>

                    <div className="plan-step">
                      <b>Day 3–5: Concept reinforcement</b>
                      <p>
                        Explain difficult concepts using
                        examples, diagrams and visual activities.
                      </p>
                    </div>

                    <div className="plan-step">
                      <b>Day 6–8: Guided practice</b>
                      <p>
                        Provide worksheets, exercises and
                        individual practice sessions.
                      </p>
                    </div>

                    <div className="plan-step">
                      <b>Day 9–10: Evaluate improvement</b>
                      <p>
                        Conduct an assessment and compare
                        the result with the initial score.
                      </p>
                    </div>

                    <div className="plan-footer">
                      <span>Duration: 10 Days</span>
                      <span>Review: Every 2 Days</span>
                    </div>

                    <button
                      className="primary small"
                      onClick={() => addPlan(s.id)}
                      disabled={addedPlans.includes(s.id)}
                    >
                      <CheckCircle2 size={14} />

                      {addedPlans.includes(s.id)
                        ? 'Added to Intervention Planner'
                        : 'Add to Intervention Planner'}
                    </button>

                  </div>
                )}

              </div>

            </div>
          )}

        </section>
      ))}
    </>
  );
}
