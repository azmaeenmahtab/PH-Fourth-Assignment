function renderJobs(jobs) {
    let jobList = document.getElementById('job-list');
    jobList.innerHTML = jobs.map(job => `
        <div id="job-${job.id}" class="card bg-base-100 shadow-xl mb-6 p-6 relative">
            <div class="flex justify-between items-start">
                <div>
                    <h2 class="font-bold text-lg text-[#183153] mb-1">${job.company}</h2>
                    <div class="text-md text-gray-700 mb-1">${job.title}</div>
                    <div class="text-sm text-gray-500 mb-2">
                        ${job.location} &bull; ${job.working_type} &bull; ${job.salary}
                    </div>
                    ${job.status === "not applied" ? "" : `<span class="badge badge-md bg-blue-100 text-blue-700 font-semibold mb-2">${job.status}</span>`}
                    
                    <p class="text-gray-600 mb-4">${job.description}</p>
                    <button onclick="handleInterviewBtnClick(${job.id})" class="btn btn-outline btn-success btn-sm mr-2">INTERVIEW</button>
                    <button onclick="handleRejectBtnClick(${job.id})" class="btn btn-outline btn-error btn-sm">REJECTED</button>
                </div>
                <button onclick="handleDeleteJob(${job.id})" class="btn rounded-full btn-ghost btn-sm text-gray-400 hover:text-red-500 absolute top-4 right-4 px-2">
                    <img src="./assets/Trash.png" alt="Delete" class="w-4 h-4">
                </button>
            </div>
        </div>
    `).join('');

    document.getElementById("total-job-num").textContent = alljobs.length;
    document.getElementById("interviewed-job-num").textContent = interviewedJobs.length;
    document.getElementById("rejected-job-num").textContent = rejectedJobs.length;

    if(currentview === "all"){
        document.getElementById("job-number").textContent = alljobs.length;
    } else if(currentview === "interviewed"){
        document.getElementById("job-number").textContent = interviewedJobs.length;
    } else if(currentview === "rejected"){
        document.getElementById("job-number").textContent = rejectedJobs.length;
    }


    document.getElementById("all-job-btn").classList.toggle("btn-active", currentview === "all");
    document.getElementById("interviewed-job-btn").classList.toggle("btn-active", currentview === "interviewed");
    document.getElementById("rejected-job-btn").classList.toggle("btn-active", currentview === "rejected");
 }

document.addEventListener('DOMContentLoaded', () => {
    renderJobs(alljobs);
});
