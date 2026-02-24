
function handleInterviewBtnClick(jobId) {
    let job = alljobs.find(job => job.id === jobId);
    job.status = "interviewed";
    if(!interviewedJobs.some(j => j.id === jobId)){
        interviewedJobs.push(job);
    }
    console.log(alljobs);

    rejectedJobs = rejectedJobs.filter(j => j.id !== jobId);
    console.log(alljobs);
    if(currentview === "all"){
        renderJobs(alljobs);
    } else if(currentview === "interviewed"){
        renderJobs(interviewedJobs);
    } else if(currentview === "rejected"){
        renderJobs(rejectedJobs);
    }
 
    document.getElementById("total-job-num").textContent = alljobs.length;
    document.getElementById("interviewed-job-num").textContent = interviewedJobs.length;
    document.getElementById("rejected-job-num").textContent = rejectedJobs.length;
    
}

function handleRejectBtnClick(jobId) {
    let job = alljobs.find(job => job.id === jobId);
    job.status = "rejected";
    if(!rejectedJobs.some(j => j.id === jobId)){
        rejectedJobs.push(job);
    }
    interviewedJobs = interviewedJobs.filter(j => j.id !== jobId);
    console.log(job);
    if(currentview === "all"){
        renderJobs(alljobs);
    } else if(currentview === "interviewed"){
        renderJobs(interviewedJobs);
    } else if(currentview === "rejected"){
        renderJobs(rejectedJobs);
    }

    document.getElementById("total-job-num").textContent = alljobs.length;
    document.getElementById("interviewed-job-num").textContent = interviewedJobs.length;
    document.getElementById("rejected-job-num").textContent = rejectedJobs.length;
 
}

function handleInterviewedJobShow(){
    currentview = "interviewed";
    let panel = document.getElementById("job-list");
    if(interviewedJobs.length === 0){
        panel.innerHTML = "<p class='text-gray-500 text-center mt-10'>No interviewed jobs yet.</p>";
        return;
    }else{
        renderJobs(interviewedJobs);
    }

        document.getElementById("total-job-num").textContent = alljobs.length;
    document.getElementById("interviewed-job-num").textContent = interviewedJobs.length;
    document.getElementById("rejected-job-num").textContent = rejectedJobs.length;
}
function handleAllJobShow(){
    currentview = "all";
    let panel = document.getElementById("job-list");
    if(alljobs.length === 0){
        panel.innerHTML = "<p class='text-gray-500 text-center mt-10'>No interviewed jobs yet.</p>";
        return;
    }else{
        renderJobs(alljobs);
    }
        document.getElementById("total-job-num").textContent = alljobs.length;
    document.getElementById("interviewed-job-num").textContent = interviewedJobs.length;
    document.getElementById("rejected-job-num").textContent = rejectedJobs.length;
}
function handleRejectedJobShow(){
    currentview = "rejected";
    let panel = document.getElementById("job-list");
    if(rejectedJobs.length === 0){
        panel.innerHTML = "<p class='text-gray-500 text-center mt-10'>No interviewed jobs yet.</p>";
        return;
    }else{
        renderJobs(rejectedJobs);
    }
        document.getElementById("total-job-num").textContent = alljobs.length;
    document.getElementById("interviewed-job-num").textContent = interviewedJobs.length;
    document.getElementById("rejected-job-num").textContent = rejectedJobs.length;
}

document.getElementById("job-list");