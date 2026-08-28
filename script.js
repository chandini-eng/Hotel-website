
const scrollRevealOption = {
   distance : "50px",
   origin : "bottom",
   duration : 1000,
};

ScrollReveal().reveal(".desc p",{
   ...scrollRevealOption,
});

ScrollReveal().reveal(".desc h1",{
   ...scrollRevealOption,
   delay : 500,
});
ScrollReveal().reveal(".img img",{
   ...scrollRevealOption,
   origin: "left",
});
ScrollReveal().reveal(".about1 h4",{
  ...scrollRevealOption,
  delay : 500,
})
ScrollReveal().reveal(".about1 h2",{
   ...scrollRevealOption,
   delay : 1000,
})
ScrollReveal().reveal(".about1 p",{
   ...scrollRevealOption,
   delay : 1500,
})
ScrollReveal().reveal(".about1 .btn3",{
   ...scrollRevealOption,
   delay : 2000,
})
ScrollReveal().reveal(".room",{
   ...scrollRevealOption,
   interval : 500,
})
ScrollReveal().reveal(".service .icon1",{
   ...scrollRevealOption,
   interval : 500,
   origin : "left",
})
ScrollReveal().reveal(".explore1 .exploredesc",{
  ...scrollRevealOption,
  origin : "left",
})

