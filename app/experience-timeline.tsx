import { jobs } from "./data";

/* Native details: works without JavaScript and with the keyboard. */
export function ExperienceTimeline() {
  return <div>{jobs.map((job, index) => <details className="job" key={job.company} open={index === 0}>
    <summary>
      <span className="dates">{job.dates}</span>
      <span className="co">{job.company}</span>
      <span className="role">{job.role}<small>{job.location}</small></span>
      <span className="toggle" aria-hidden="true" />
    </summary>
    <div className="job-body">
      <span aria-hidden="true" />
      <div><p>{job.detail}</p><ul>{job.contributions.map(item => <li key={item}>{item}</li>)}</ul><p className="tools">{job.tools}</p></div>
    </div>
  </details>)}</div>;
}
