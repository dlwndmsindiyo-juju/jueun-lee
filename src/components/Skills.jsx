import { useState } from "react";
import { skills } from "../data/portfolio";

function SkillSet({ hidden = false }) {
  return (
    <div className="profile-skills__set" aria-hidden={hidden || undefined}>
      {skills.groups.map((group) => (
        <div className="profile-skills__group" key={group.label}>
          <h4>{group.label}</h4>
          <ul className="profile-skills__icons">
            {group.items.map((item) => (
              <li key={item.name}>
                {item.icon && <img src={item.icon} alt="" />}
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="profile-skills" id="skills" aria-labelledby="profile-skills-title" data-reveal>
      <div className="profile-skills__head">
        <h3 id="profile-skills-title">SKILLS & TOOLS</h3>
        <button
          type="button"
          className="profile-skills__pause"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? "기술 아이콘 자동 이동 재생" : "기술 아이콘 자동 이동 정지"}
        >
          {paused ? "재생" : "일시정지"}
        </button>
      </div>
      <div className={`profile-skills__marquee${paused ? " is-paused" : ""}`}>
        <div className="profile-skills__track">
          <SkillSet />
          <SkillSet hidden />
        </div>
      </div>
    </section>
  );
}
