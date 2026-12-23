import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section
      className="profile-education"
      id="education"
      aria-labelledby="profile-education-title"
      data-reveal
    >
      <div>
        <h3 id="profile-education-title">학력 및 교육</h3>
        <p className="profile-education__org">
          이젠아카데미 DX교육센터 <span>{education.badge}</span>
        </p>
        <p>{education.course}</p>
        <p className="profile-education__meta">
          {education.period} · {education.location}
        </p>
        <div className="profile-education__school">
          <p className="profile-education__org">
            {education.school.name} <span>{education.school.status}</span>
          </p>
          <p>{education.school.major}</p>
          <p className="profile-education__meta">{education.school.period}</p>
        </div>
      </div>
      <div>
        <h3>주요 활동 및 성과</h3>
        <ul className="profile-education__achievements">
          {education.achievements.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
