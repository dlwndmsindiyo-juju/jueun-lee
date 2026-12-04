import { useRef } from 'react';
import { Link } from 'react-router-dom';
import useScrollHighlight from '../hooks/useScrollHighlight';
import useReveal from '../hooks/usereveal';
import DetailNav from './DetailNav';
import WebsiteLink from './WebsiteLink';
import './ProjectDetailContent.css';

const NAV_ITEMS = [
  { id: 'detail-intro', label: '프로젝트 소개', mobileLabel: '소개' },
  { id: 'detail-role', label: '담당한 작업', mobileLabel: '담당' },
  { id: 'detail-process', label: '문제 해결 과정', mobileLabel: '문제 해결' },
  { id: 'detail-next', label: '앞으로 개선할 점', mobileLabel: '개선' },
];

function HighlightedText({ text }) {
  return text.split(/\[\[([^\]]+)\]\]/).map((part, index) => (
    index % 2 ? <mark key={index} className="profile-highlight">{part}</mark> : part
  ));
}

// 모든 프로젝트가 공유하는 상세 레이아웃. 프로젝트별 내용은 data에서 전달합니다.
export default function ProjectDetailContent({ project }) {
  const detailRef = useRef(null);
  useReveal(true, 0, detailRef, 0.9);
  useScrollHighlight(detailRef, '.profile-highlight');
  const hasCases = project.cases?.length > 0;
  const hasNext = Boolean(project.nextSummary);
  const navItems = NAV_ITEMS.filter(({ id }) => {
    if (id === 'detail-process') return hasCases;
    if (id === 'detail-next') return hasNext;
    return true;
  });

  return (
    <main className="case-study" id="home" ref={detailRef}>
      <DetailNav items={navItems} />
      <section className="case-study__intro case-study__inner" id="detail-intro">
        <nav className="case-study__breadcrumb" aria-label="현재 위치">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li aria-current="page">{project.breadcrumb || project.title.split(' / ')[0]}</li>
          </ol>
        </nav>
        <div data-reveal>
          <p className="case-study__kicker">{project.kicker}</p>
          <h1>{project.title}</h1>
          <p className="case-study__summary">{project.summary}</p>
          <ul className="case-study__stack" aria-label="사용 기술">
            {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </div>
        <WebsiteLink link={project.link} className="case-study__website-link" reveal />
        <img data-reveal className={project.showFullImage ? 'case-study__image case-study__image--full' : 'case-study__image'} src={project.image} alt={`${project.title} 대표 이미지`} />
      </section>
      <section className="case-study__role case-study__inner" id="detail-role" data-reveal>
        <h2>담당한 작업</h2>
        <p><HighlightedText text={project.role} /></p>
        {project.roleHighlight && <p><strong>{project.roleHighlight}</strong></p>}
        {project.duties.length > 0 && <>
          <h3>주요 작업</h3>
          <ul>{project.duties.map((duty) => <li key={duty}><HighlightedText text={duty} /></li>)}</ul>
        </>}
      </section>
      {hasCases && (
        <section id="detail-process" className="case-study__process">
          <div className="case-study__process-intro case-study__inner" data-reveal>
            <h2>문제 해결 과정</h2>
            <p>{project.processFlow || '문제 → 원인 분석 → 해결 방법 → 검증 → 배운 점'}</p>
            <p>{project.processDescription || '역할 설명보다 원인을 좁혀간 판단과 해결 과정, 배운 점을 중심으로 읽을 수 있도록 구성했습니다.'}</p>
          </div>
          {project.cases.map((item) => (
            <section className="case-study__case" key={item.title}>
              <div className="case-study__inner" data-reveal>
                <h3>{item.title}</h3>
                <ul className="case-study__steps" role="list">{item.steps.map(([label, body]) => (
                  <li className="case-study__step" key={label}>
                    <span className="case-study__step-term"><span className="case-study__step-label">{label}</span></span>
                    <p className="case-study__step-body"><HighlightedText text={body} /></p>
                  </li>
                ))}</ul>
                <aside className="case-study__lesson">
                  <h4>{project.lessonLabel || '이 경험에서 배운 점'}</h4>
                  <p><HighlightedText text={item.lesson} /></p>
                </aside>
              </div>
            </section>
          ))}
          {project.relatedCode?.length > 0 && (
            <div className="case-study__references case-study__inner" data-reveal>
              <table>
                <caption>
                  관련 코드
                  <span className="case-study__window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </caption>
                <thead>
                  <tr><th scope="col">기능</th><th scope="col">파일 경로</th></tr>
                </thead>
                <tbody>
                  {project.relatedCode.map(({ feature, paths }) => (
                    <tr key={feature}>
                      <th scope="row">{feature}</th>
                      <td>{paths.map((path) => <code key={path}>{path}</code>)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
      <section className="case-study__next case-study__inner" id="detail-next">
        {hasNext && <div data-reveal>
          <h2>앞으로 개선할 점</h2>
          <p><HighlightedText text={project.nextSummary} /></p>
          {project.nextReflection && <p><HighlightedText text={project.nextReflection} /></p>}
        </div>}
        <Link to="/#project" data-reveal>프로젝트 섹션으로 돌아가기</Link>
      </section>
    </main>
  );
}
