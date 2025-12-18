import './index.css'

import {AiFillCalendar} from 'react-icons/ai'

const ProjectTimelineCard = props => {
  const {project} = props
  const {projectTitle, description, imageUrl, duration, projectUrl} = project

  return (
    <div className="project-container">
      <img src={imageUrl} alt="project" className="project-img" />
      <div className="project-title-duration-container">
        <h3 className="project-title">{projectTitle}</h3>
        <div className="calender-icon-duration-container">
          <AiFillCalendar className="calender-icon" />
          <p className="project-duration">{duration}</p>
        </div>
      </div>
      <p className="project-description">{description}</p>
      <a
        href={projectUrl}
        target="_blank"
        rel="noreferrer"
        className="anchor-element"
      >
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
