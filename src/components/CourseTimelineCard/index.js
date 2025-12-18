import './index.css'

import {AiFillClockCircle} from 'react-icons/ai'

const CourseTimelineCard = props => {
  const {course} = props
  const {courseTitle, description, duration, tagsList} = course

  return (
    <div className="course-container">
      <div className="course-title-duration-container">
        <h3 className="course-title">{courseTitle}</h3>
        <div className="clock-icon-duration-container">
          <AiFillClockCircle className="clock-icon" />
          <p className="course-duration">{duration}</p>
        </div>
      </div>
      <p className="course-description">{description}</p>
      <div className="tag-container">
        {tagsList.map(eachTag => (
          <li key={eachTag.id} className="tagItem">
            <p className="tag">{eachTag.name}</p>
          </li>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard
