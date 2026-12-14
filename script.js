let arr = [
    {
        username: "Rahul Sharma",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
        profession: "Web Developer",
        description: "Passionate about creating modern websites."
    },
    {
        username: "Priya Singh",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
        profession: "UI/UX Designer",
        description: "Designing beautiful and user-friendly interfaces."
    },
    {
        username: "Aman Verma",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
        profession: "Software Engineer",
        description: "Building creative software solutions."
    },
    {
        username: "Sneha Patel",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
        profession: "Photographer",
        description: "Capturing beautiful moments through my camera."
    },
    {
        username: "Arjun Mehta",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        profession: "Digital Marketer",
        description: "Helping brands grow through digital marketing."
    },
    {
        username: "Neha Gupta",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
        profession: "Content Creator",
        description: "Creating engaging content for social media."
    }
];


let sum ='';

arr.forEach(function(elem) {
  sum=sum+`<div class="card">
        <img src="${elem.image}">
             <h3> ${elem.username}</h3>
        <h4>${elem.profession}k</h4>
        <p> ${elem.description} </p>
    </div>`
   
});

var main  =document.querySelector('main')
main.innerHTML=sum;