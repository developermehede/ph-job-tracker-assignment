let interviewList = [];
let rejectedList = [];

let total = document.getElementById('total-count');
let interviewCount = document.getElementById('interview-count');
let rejectedCount = document.getElementById('rejected-count');
let tabJobCount = document.getElementById('tab-job-count');

const jobPostContainer = document.getElementById('job-post-container');
const mainContainer = document.querySelector('main');
const filteredSection = document.getElementById('filtered-section');
const allCardsSection = document.getElementById('allCards');


function calculateCount(){
    total.innerText = jobPostContainer.childElementCount;
    interviewCount.innerText = interviewList.length;
    rejectedCount.innerText = rejectedList.length;
}
calculateCount();


function toggleStyle(id){

    const buttons = document.querySelectorAll('.available-jobs-btn');

    buttons.forEach(btn => {
        btn.classList.remove('bg-[#3B82F6]','text-white');
        btn.classList.add('bg-white','text-black');
    });

    const activeBtn = document.getElementById(id);
    activeBtn.classList.remove('bg-white','text-black');
    activeBtn.classList.add('bg-[#3B82F6]','text-white');

    if(id == 'all-filter-btn'){
        filteredSection.classList.add('hidden');
        allCardsSection.classList.remove('hidden');
        tabJobCount.innerText = jobPostContainer.childElementCount;
    }

    else if(id == 'interview-filter-btn'){
        allCardsSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderInterview();
        tabJobCount.innerText = interviewList.length;
    }

    else if(id == 'rejected-filter-btn'){
        allCardsSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderRejected();
        tabJobCount.innerText = rejectedList.length;
    }
}


mainContainer.addEventListener('click', function(e){

    if(e.target.classList.contains('interview-job-btn')){

        const parentNode = e.target.parentNode.parentNode.parentNode;

        const cardTitle = parentNode.querySelector('.card-title').innerText;
        const cardSubTitle = parentNode.querySelector('.card-sub-title').innerText;
        const cardJobDetails = parentNode.querySelector('.card-job-details').innerText;
        const cardJobDescription = parentNode.querySelector('.card-job-description').innerText;
        const cardInterviewJobBtn = parentNode.querySelector('.interview-job-btn').innerText;
        const cardRejectedJobBtn = parentNode.querySelector('.rejected-job-btn').innerText;

        parentNode.querySelector('.job-status').innerText = 'Interview';

        rejectedList = rejectedList.filter(item => item.cardTitle != cardTitle);

        const exist = interviewList.find(item => item.cardTitle == cardTitle);
        if(!exist){
            interviewList.push({
                cardTitle,
                cardSubTitle,
                cardJobDetails,
                cardJobDescription,
                status: 'Interview',
                cardInterviewJobBtn,
                cardRejectedJobBtn
            });
        }

        calculateCount();
    }


    else if(e.target.classList.contains('rejected-job-btn')){

        const parentNode = e.target.parentNode.parentNode.parentNode;

        const cardTitle = parentNode.querySelector('.card-title').innerText;
        const cardSubTitle = parentNode.querySelector('.card-sub-title').innerText;
        const cardJobDetails = parentNode.querySelector('.card-job-details').innerText;
        const cardJobDescription = parentNode.querySelector('.card-job-description').innerText;
        const cardInterviewJobBtn = parentNode.querySelector('.interview-job-btn').innerText;
        const cardRejectedJobBtn = parentNode.querySelector('.rejected-job-btn').innerText;

        parentNode.querySelector('.job-status').innerText = 'Rejected';

        interviewList = interviewList.filter(item => item.cardTitle != cardTitle);

        const exist = rejectedList.find(item => item.cardTitle == cardTitle);
        if(!exist){
            rejectedList.push({
                cardTitle,
                cardSubTitle,
                cardJobDetails,
                cardJobDescription,
                status: 'Rejected',
                cardInterviewJobBtn,
                cardRejectedJobBtn
            });
        }

        calculateCount();
    }


    else if(e.target.classList.contains('delete-btn')){

        const parentNode = e.target.parentNode.parentNode;
        const cardTitle = parentNode.querySelector('.card-title').innerText;

        parentNode.remove();

        interviewList = interviewList.filter(item => item.cardTitle != cardTitle);
        rejectedList = rejectedList.filter(item => item.cardTitle != cardTitle);

        calculateCount();

        if(filteredSection.classList.contains('hidden')){
            tabJobCount.innerText = jobPostContainer.childElementCount;
        }else{
            tabJobCount.innerText = filteredSection.childElementCount;
        }
    }

});


function renderInterview(){

    filteredSection.innerHTML = '';

    if(interviewList.length == 0){
        filteredSection.innerHTML = `
            <div class="text-center mt-10">
                <img class="block mx-auto" src="icons/jobs.png" alt="">
                <h3 class="text-2xl font-semibold text-gray-600">No Jobs Available</h3>
                <p class="text-gray-500 mt-2">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }

    interviewList.forEach(item => {

        let div = document.createElement('div');
        div.className = 'flex justify-between bg-white rounded-lg p-6 mb-6';

        div.innerHTML = `
            <div>
                <h4 class="text-2xl font-bold text-[#002C5C] card-title">${item.cardTitle}</h4>
                <p class="text-2xl text-gray-600 mt-2 mb-4 card-sub-title">${item.cardSubTitle}</p>
                <p class="text-xl text-gray-600 mb-4 card-job-details">${item.cardJobDetails}</p>
                <button class="bg-blue-50 rounded text-[#002C5C] py-2 px-3 font-medium mb-2 job-status">${item.status}</button>
                <p class="card-job-description">${item.cardJobDescription}</p>
                <div class="flex gap-3 mt-4">
                    <button class="border-green-400  cursor-pointer text-green-400 border-2 text-xl font-semibold py-2 px-3 rounded-lg interview-job-btn">${item.cardInterviewJobBtn}</button>
                    <button class="border-red-400  cursor-pointer border-2 text-red-400 text-xl font-semibold py-2 px-3 rounded-lg rejected-job-btn">${item.cardRejectedJobBtn}</button>
                </div>
            </div>
            <div>
                <img class="cursor-pointer delete-btn" src="icons/delete.svg" alt="">
            </div>
        `;

        filteredSection.appendChild(div);
    });

}


function renderRejected(){

    filteredSection.innerHTML = '';

    if(rejectedList.length == 0){
        filteredSection.innerHTML = `
            <div class="text-center mt-10">
                <img class="block mx-auto" src="icons/jobs.png" alt="">
                <h3 class="text-2xl font-semibold text-gray-600">No Jobs Available</h3>
                <p class="text-gray-500 mt-2">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }

    rejectedList.forEach(item => {

        let div = document.createElement('div');
        div.className = 'flex justify-between bg-white rounded-lg p-6 mb-6';

        div.innerHTML = `
            <div>
                <h4 class="text-2xl font-bold text-[#002C5C] card-title">${item.cardTitle}</h4>
                <p class="text-2xl text-gray-600 mt-2 mb-4 card-sub-title">${item.cardSubTitle}</p>
                <p class="text-xl text-gray-600 mb-4 card-job-details">${item.cardJobDetails}</p>
                <button class="bg-blue-50 rounded text-[#002C5C] py-2 px-3 font-medium mb-2 job-status">${item.status}</button>
                <p class="card-job-description">${item.cardJobDescription}</p>
                <div class="flex gap-3 mt-4">
                    <button class="border-green-400  cursor-pointer text-green-400 border-2 text-xl font-semibold py-2 px-3 rounded-lg interview-job-btn">${item.cardInterviewJobBtn}</button>
                    <button class="border-red-400  cursor-pointer border-2 text-red-400 text-xl font-semibold py-2 px-3 rounded-lg rejected-job-btn">${item.cardRejectedJobBtn}</button>
                </div>
            </div>
            <div>
                <img class="cursor-pointer delete-btn" src="icons/delete.svg" alt="">
            </div>
        `;

        filteredSection.appendChild(div);
    });

}