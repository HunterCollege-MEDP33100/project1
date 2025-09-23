const button = document.querySelector('.about-button');
const timelineText = document.querySelector('.timeline');
const timelineLine = document.querySelector('.timeline-line');
const buttonClick = document.getElementById('button-click');

window.addEventListener('load', function () {
    this.setTimeout(function () {
        alert("Hover over the text for images.");
    }, 500)
}) //alert pops up only when every element on the page has loaded in, delayed by 500ms

//click to enable sidebar, button has sound
button.addEventListener('click', enableSidebar);
button.addEventListener('click', playAudio);

function playAudio() {
    buttonClick.play();
}


//clicking on the button will enable a sidebar to pop up
function enableSidebar() {
    const sidebar = document.querySelector('.about-me')
    sidebar.classList.toggle('open')

    timelineText.classList.toggle('shifted')
    timelineLine.classList.toggle('shifted')
};

//applies colorUpdate both to when page is loaded and user scrolls
window.addEventListener('scroll', colorUpdate)
window.addEventListener('load', colorUpdate)

function colorUpdate() {
    const scrollPos = window.scrollY / (document.body.scrollHeight - window.innerHeight);//Calculates how far the page has been scrolled as a value between 0 (top) and 1 (bottom). Window is a built in element(?), and scrollY is a read-only property that returns the pixels a document has scrolled from the upper left corner of the window. We divide the amount of pixels already scrolled by (the full height of the page, even if it's not shown on screen, minus the height of what we can see on screen). Therefore, it's how far you've scrolled/total scrollable distance 

    //assigns each element their own colors 
    document.body.style.backgroundColor = transitionCol(scrollPos, [255, 214, 103], [25, 140, 223], [67, 9, 148])
    timelineText.style.color = transitionCol(scrollPos, [175, 130, 6], [0, 57, 163], [189, 178, 255])
    timelineLine.style.backgroundColor = transitionCol(scrollPos, [175, 130, 6], [0, 57, 163], [189, 178, 255])

}

function transitionCol(scrollPos, col1, col2, col3) {

    let r, g, b;

    if (scrollPos < 0.5) { //if the scroll position is less than half of webpage
        const scrollAmt = scrollPos / 0.5; //scrollPos is at 0 by default
        r = col1[0] + (col2[0] - col1[0]) * scrollAmt;
        //color = start + (end - start) * distance traveled
        g = col1[1] + (col2[1] - col1[1]) * scrollAmt;
        b = col1[2] + (col2[2] - col1[2]) * scrollAmt;
    } else { //if scroll position is the other half
        const scrollAmt = (scrollPos - 0.5) / 0.5; //new value that starts at 0 when scrollPos is 0.5 and ends at 1 when scrollPos is 1.
        r = col2[0] + (col3[0] - col2[0]) * scrollAmt;
        g = col2[1] + (col3[1] - col2[1]) * scrollAmt;
        b = col2[2] + (col3[2] - col2[2]) * scrollAmt;
    }

    return `rgb(${r}, ${g}, ${b})`; //let the website know the final colors
    //this function was pulled from chatgpt
}


// REFERENCES:
// documentElement: https://www.w3schools.com/jsref/prop_document_documentelement.asp
// scrollY: https://www.w3schools.com/jsref/prop_win_scrolly.asp#gsc.tab=0
//alert: https://www.w3schools.com/jquery/jquery_events.asp 
//set timeout: https://www.w3schools.com/jsref/met_win_settimeout.asp 
//
