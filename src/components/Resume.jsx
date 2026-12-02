import { useEffect, useRef, useState } from 'react';
import SectionHead from './SectionHead';
import Icon from './Icon';
import { resume } from '../data/portfolio';
import { resumeDocument } from '../data/resumeDocument';
import './Resume.css';

function ResumeEntry({ entry, nested = false }) {
  const Heading = nested ? 'h6' : 'h5';

  return (
    <div className="resume-document__entry">
      <Heading>{entry.title}</Heading>
      {entry.period && <span className="resume-document__period">{entry.period}</span>}
      {entry.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {entry.projects?.map((project) => <ResumeEntry key={project.title} entry={project} nested />)}
    </div>
  );
}

function ResumeDocument() {
  const content = resumeDocument;
  return (
    <div className="resume-document">
      <header>
        <span className="resume-document__label">이력서</span>
        <h3>{content.name}</h3>
        <ul className="resume-document__info" role="list">
          {content.contacts.map((item) => <li key={item.label}>
            <span className="resume-document__info-label">{item.label}</span>
            <span><a href={item.href} {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}>{item.value}</a></span>
          </li>)}
        </ul>
      </header>
      <section aria-labelledby="resume-skills">
        <h4 id="resume-skills">보유 기술</h4>
        <ul className="resume-document__skills">
          {content.skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
      {content.sections.map((section) => (
        <section key={section.id} aria-labelledby={`resume-${section.id}`}>
          <h4 id={`resume-${section.id}`}>{section.title}</h4>
          {section.entries.map((entry) => <ResumeEntry key={entry.title} entry={entry} />)}
        </section>
      ))}
    </div>
  );
}

export default function Resume() {
  const dialogRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };
  const keepFocusInDialog = (event) => {
    if (event.key !== 'Tab') return;
    const elements = [...dialogRef.current.querySelectorAll('button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.getClientRects().length > 0);
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };
  const closeOnBackdrop = (event) => {
    if (event.target !== dialogRef.current) return;
    const rect = dialogRef.current.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialogRef.current.close();
    }
  };

  return (
    <section className="section resume" id="resume" aria-labelledby="resume-title">
      <SectionHead id="resume-title" title={resume.title} description={resume.description} />
      <div className="resume__action">
        <button className="resume__open" type="button" onClick={open} aria-haspopup="dialog" aria-controls="resume-dialog">
          <Icon name="book" size={20} />이력서 보기
        </button>
      </div>
      <dialog id="resume-dialog" className="resume-dialog" ref={dialogRef} aria-labelledby="resume-dialog-title" onClose={() => setIsOpen(false)} onClick={closeOnBackdrop} onKeyDown={keepFocusInDialog}>
        <div className="resume-dialog__header">
          <h2 id="resume-dialog-title">{resume.name} 이력서</h2>
          <div className="resume-dialog__actions">
            {resume.fileUrl && <a href={resume.fileUrl} target="_blank" rel="noreferrer">새 탭에서 보기 ↗</a>}
            <button type="button" className="resume-dialog__close" onClick={() => dialogRef.current?.close()} aria-label="이력서 닫기" autoFocus>닫기</button>
          </div>
        </div>
        <div className="resume-dialog__body">
          {isOpen && (resume.fileUrl
            ? <iframe className="resume-dialog__pdf" title={`${resume.name} 이력서 PDF`} src={resume.fileUrl} />
            : <ResumeDocument />)}
        </div>
      </dialog>
    </section>
  );
}
