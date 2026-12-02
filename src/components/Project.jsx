import { Link } from 'react-router-dom';
import WebsiteLink from './WebsiteLink';
import SectionHead from './SectionHead';
import { delay } from '../hooks/reveal';
import { projects } from '../data/portfolio';
import './ProjectCard.css';

// portfolio.js의 detailHref("?project=slug" 또는 "/project/slug")에서 slug를 뽑습니다.
function getSlug(item) {
  const href = item.detailHref || '';
  const fromQuery = new URLSearchParams(href.split('?')[1] || '').get('project');
  if (fromQuery) return fromQuery;
  const match = href.match(/\/project\/([^/?#]+)/);
  return match ? match[1] : null;
}

function ProjectCard({ item, order }) {
  const slug = getSlug(item);
  const stack = item.stack || [];

  return (
    <div className="pcard-wrap" data-reveal style={delay((order % 2) * 0.12)}>
      <div id={item.id} className="pcard">
        <h4 className="pcard__title">{item.title}</h4>

        {/* 호버하면 이미지만 살짝 커집니다 */}
        <div className="pcard__art" aria-hidden="true">
          {item.image ? (
            <img src={item.image} alt="" loading="lazy" draggable={false} />
          ) : (
            <span className="pcard__ghost">{item.placeholder || item.title}{item.placeholderCaption && <small>{item.placeholderCaption}</small>}</span>
          )}
        </div>

        <div className="pcard__body">
          <p className="pcard__k">{item.roleLabel || item.subtitle}</p>
          <p className="pcard__sum">{item.cardSummary || item.summary}</p>

          <div className="pcard__stack">
            {stack.length > 0 && (
              <ul className="pcard__chips" aria-label="기술 스택">
                {stack.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
            )}
            {item.stackNote && <p className="pcard__note">{item.stackNote}</p>}
          </div>
          <div className="pcard__foot">
            <WebsiteLink link={item.link} />
            {slug ? (
              <Link className="pcard__cta" to={`/project/${slug}`}>
                {item.detailLabel || '작업 과정 보기'}
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </Link>
            ) : (
              <span className="pcard__soon">준비 중</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Project() {
  return (
    <section className="section project project--cards" id="project" aria-labelledby="project-title">
      <SectionHead id="project-title" title={projects.title} />

      {projects.groups.map((group) => (
        <div className="project-group" key={group.label}>
          <h3 className="project-group__title" data-reveal style={delay(0)}>
            {group.label}
          </h3>
          <div className="project-grid">
            {group.items.map((item, i) => (
              <ProjectCard key={item.id || item.title} item={item} order={i} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
