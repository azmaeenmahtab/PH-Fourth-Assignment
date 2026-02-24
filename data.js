let currentview = "all";


let alljobs = [
    {
        id: 1,
        title: "Software Engineer",
        company: "Tech Company A",
        location: "New York, NY",
        salary: "$100,000 - $120,000",
        working_type: "Full-time",
        status: "not applied",
        description: "We are looking for a skilled software engineer to join our team.",
    },
    {
        id: 2,
        title: "Frontend Developer",
        company: "Web Solutions",
        location: "San Francisco, CA",
        salary: "$90,000 - $110,000",
        working_type: "Part-time",
        status: "not applied",
        description: "Seeking a creative frontend developer with React experience.",
    },
    {
        id: 3,
        title: "Data Analyst",
        company: "Analytics Pro",
        location: "Remote",
        salary: "$70,000 - $90,000",
        working_type: "Full-time",
        status: "not applied",
        description: "Analyze and interpret complex data sets for business insights.",
    },
    {
        id: 4,
        title: "UI/UX Designer",
        company: "Design Studio",
        location: "Austin, TX",
        salary: "$60,000 - $80,000",
        working_type: "Part-time",
        status: "not applied",
        description: "Design user interfaces and improve user experience for mobile apps.",
    },
    {
        id: 5,
        title: "Backend Developer",
        company: "CloudTech",
        location: "Seattle, WA",
        salary: "$105,000 - $130,000",
        working_type: "Full-time",
        status: "not applied",
        description: "Develop and maintain scalable backend systems using Node.js.",
    },
    {
        id: 6,
        title: "QA Tester",
        company: "Quality Matters",
        location: "Boston, MA",
        salary: "$55,000 - $70,000",
        working_type: "Part-time",
        status: "not applied",
        description: "Test software products and report bugs to the development team.",
    },
    {
        id: 7,
        title: "DevOps Engineer",
        company: "InfraWorks",
        location: "Chicago, IL",
        salary: "$110,000 - $135,000",
        working_type: "Full-time",
        status: "not applied",
        description: "Implement CI/CD pipelines and manage cloud infrastructure.",
    },
    {
        id: 8,
        title: "Technical Writer",
        company: "DocuPro",
        location: "Remote",
        salary: "$50,000 - $65,000",
        working_type: "Part-time",
        status: "not applied",
        description: "Create and maintain technical documentation for software products.",
    },
]

let interviewedJobs = alljobs.filter(job => job.status === "interviewed");

let rejectedJobs = alljobs.filter(job => job.status === "rejected");


let totaljobcount = alljobs.length;
let interviewedjobcount = interviewedJobs.length;
let rejectedjobcount = rejectedJobs.length;