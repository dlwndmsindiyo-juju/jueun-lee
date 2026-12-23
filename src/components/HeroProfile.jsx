import { useRef } from "react";
import useScrollHighlight from "../hooks/useScrollHighlight";
import { delay } from "../hooks/reveal";
import profileImg from "../assets/profile-img.png";
import capImg from "../assets/cap.svg";
import headphoneImg from "../assets/headphone.svg";
import swimImg from "../assets/swim.svg";
import { certifications } from "../data/portfolio";

const ORBIT = [
  { key: "cap", src: capImg, deg: -58, w: 27 },
  { key: "swim", src: swimImg, deg: 183, w: 22 },
  { key: "phone", src: headphoneImg, deg: 23, w: 17 },
].map((o) => ({
  ...o,
  left: 50 + 50 * Math.cos((o.deg * Math.PI) / 180),
  top: 50 + 50 * Math.sin((o.deg * Math.PI) / 180),
}));

export default function HeroProfile() {
  const profileRef = useRef(null);

  useScrollHighlight(profileRef, ".profile-highlight");

  return (
    <section className="hero-bottom-section" ref={profileRef}>
      <div className="hero-profile-container" data-reveal style={delay(0)}>
        <div className="hero-profile-visual" aria-hidden="true">
          <span className="hero-profile-ring hero-profile-ring--outer" />
          <span className="hero-profile-ring hero-profile-ring--inner" />
          <img
            className="hero-profile-photo"
            src={profileImg}
            alt=""
            draggable={false}
          />
          <div className="hero-profile-orbit">
            {ORBIT.map((o) => (
              <span
                key={o.key}
                className="orbit-item"
                style={{
                  left: `${o.left}%`,
                  top: `${o.top}%`,
                  width: `${o.w}%`,
                }}
              >
                <img src={o.src} alt="" draggable={false} />
              </span>
            ))}
          </div>
        </div>
        <div className="hero-profile-info">
          <h3 className="hero-profile-name">이주은</h3>
          <p className="hero-profile-subtitle">
            WEB PUBLISHER & FRONTEND DEVELOPER
          </p>
          <p className="hero-profile-desc-top">
            화면을 <mark className="profile-highlight">관찰</mark>하고, 원인을{" "}
            <mark className="profile-highlight">분석</mark>해 문제를{" "}
            <mark className="profile-highlight">해결</mark>합니다.
          </p>
          <p className="hero-profile-desc-main">
            디자인 의도를 반영해 반응형 화면을 구현하고, JavaScript와 React로
            사용자 인터랙션을 연결합니다.
            <br />
            화면의 동작과 사용 흐름을 확인하며 완성도를 높입니다.
          </p>
          <div className="profile-certifications">
            <h4>자격증</h4>
            <ul>
              {certifications.map(({ name, date }) => (
                <li key={name}>
                  <span>{name}</span>
                  <time dateTime={date.replace(".", "-")}>{date}</time>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
