function handleInterviewBtnClick(jobId) {
    // alert('Interview button clicked for job ID: ' + jobId);
    const job = alljobs.find(job => job.id === jobId);
    job.status = "interviewed";
    interviewedJobs.push(job);
    console.log(job);

}

function handleRejectBtnClick(jobId) {
    const job = alljobs.find(() => {
        return job.id === jobId;
    })
    job.status = "rejected";
    interviewedJobs.push(job);
}

function handleInterviewedJobShow(){
    const panel = document.getElementById("job-list");
    if(interviewedJobs.length === 0){
        panel.innerHTML = "<p class='text-gray-500 text-center mt-10'>No interviewed jobs yet.</p>";
        return;
    }else{
        renderJobs(interviewedJobs);
    }
}
function handleAllJobShow(){
    const panel = document.getElementById("job-list");
    if(interviewedJobs.length === 0){
        panel.innerHTML = "<p class='text-gray-500 text-center mt-10'>No interviewed jobs yet.</p>";
        return;
    }else{
        renderJobs(interviewedJobs);
    }
}
function handleRejectedJobShow(){
    const panel = document.getElementById("job-list");
    if(interviewedJobs.length === 0){
        panel.innerHTML = "<p class='text-gray-500 text-center mt-10'>No interviewed jobs yet.</p>";
        return;
    }else{
        renderJobs(interviewedJobs);
    }
}

document.getElementById("job-list")