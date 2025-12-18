import {Chrono} from 'react-chrono'
import './index.css'

import ProjectTimelineCard from '../ProjectTimelineCard'
import CourseTimelineCard from '../CourseTimelineCard'

const TimelineView = props => {
  const {timelineItemsList} = props

  return (
    <div className="app-container">
      <div className="responsive-container">
        <div className="heading-container">
          <h1 className="heading">
            <span className="title">MY JOURNEY OF</span>
            <br />
            CCBP 4.0
          </h1>
        </div>
        <Chrono
          items={timelineItemsList}
          mode="VERTICAL_ALTERNATING"
          theme={{
            primary: '#0967d2',
            secondary: '#ffffff',
            cardBgColor: 'white',
            titleColor: '#0967d2',
          }}
        >
          {timelineItemsList.map(eachEvent => (
            <div key={eachEvent.id}>
              {eachEvent.categoryId === 'PROJECT' ? (
                <ProjectTimelineCard project={eachEvent} />
              ) : (
                <CourseTimelineCard course={eachEvent} />
              )}
            </div>
          ))}
        </Chrono>
      </div>
    </div>
  )
}

export default TimelineView
