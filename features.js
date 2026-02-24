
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
    if(currentview === "all"){
        document.getElementById("job-number").textContent = alljobs.length;
    } else if(currentview === "interviewed"){
        document.getElementById("job-number").textContent = interviewedJobs.length;
    } else if(currentview === "rejected"){
        document.getElementById("job-number").textContent = rejectedJobs.length;
    }
    let panel = document.getElementById("job-list");
    if(interviewedJobs.length === 0){
        panel.innerHTML = 
        "<img src='./assets/jobs.png' alt='No Data' class='mx-auto mt-10 mb-4 w-16 h-16'><br><p class='text-gray-500 text-center'>No rejected jobs yet.</p>";
        return;
    }else{
        renderJobs(interviewedJobs);
    }


}
function handleAllJobShow(){
    currentview = "all";
            if(currentview === "all"){
        document.getElementById("job-number").textContent = alljobs.length;
    } else if(currentview === "interviewed"){
        document.getElementById("job-number").textContent = interviewedJobs.length;
    } else if(currentview === "rejected"){
        document.getElementById("job-number").textContent = rejectedJobs.length;
    }
    let panel = document.getElementById("job-list");
    if(alljobs.length === 0){
        panel.innerHTML = "<img src='./assets/jobs.png' alt='No Data' class='mx-auto mb-4 mt-10 w-16 h-16'><br><p class='text-gray-500 text-center'>No rejected jobs yet.</p>";
        return;
    }else{
        renderJobs(alljobs);
    }


}
function handleRejectedJobShow(){
    currentview = "rejected";
        if(currentview === "all"){
        document.getElementById("job-number").textContent = alljobs.length;
    } else if(currentview === "interviewed"){
        document.getElementById("job-number").textContent = interviewedJobs.length;
    } else if(currentview === "rejected"){
        document.getElementById("job-number").textContent = rejectedJobs.length;
    }
    let panel = document.getElementById("job-list");
    if(rejectedJobs.length === 0){
        panel.innerHTML = "<img src='./assets/jobs.png' alt='No Data' class='mx-auto mb-4 mt-10 w-16 h-16'><br><p class='text-gray-500 text-center'>No rejected jobs yet.</p>";
         return;
    }else{
        renderJobs(rejectedJobs);
    }


}

function handleDeleteJob(jobId){
    alljobs = alljobs.filter(job => job.id !== jobId);
    interviewedJobs = interviewedJobs.filter(job => job.id !== jobId);
    rejectedJobs = rejectedJobs.filter(job => job.id !== jobId);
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

    if(currentview === "all"){
        document.getElementById("job-number").textContent = alljobs.length;
    } else if(currentview === "interviewed"){
        document.getElementById("job-number").textContent = interviewedJobs.length;
    } else if(currentview === "rejected"){
        document.getElementById("job-number").textContent = rejectedJobs.length;
    }
}





document.getElementById("job-list");