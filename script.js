/* This one file is used by all three pages.
   Each part checks if its page has the right elements, so nothing breaks on the other pages. */


/* ===== PART 1: Countdown to Avengers: Secret Wars (home page) ===== */
function showNumber(id, value){
  // String(value).padStart(2,'0') turns 5 into "05"
  document.getElementById(id).textContent = String(value).padStart(2, '0');
}

function tick(){
  var target = new Date('2027-12-17T00:00:00');   // release date of Secret Wars
  var diff = target - new Date();                 // milliseconds left
  if (diff < 0) { diff = 0; }
  var seconds = Math.floor(diff / 1000);

  showNumber('d', Math.floor(seconds / 86400));          // 86400 seconds in a day
  showNumber('h', Math.floor(seconds % 86400 / 3600));   // 3600 seconds in an hour
  showNumber('m', Math.floor(seconds % 3600 / 60));
  showNumber('s', seconds % 60);
}

if (document.getElementById('countdown')) {
  tick();                    // show the numbers right away
  setInterval(tick, 1000);   // then update every 1000 ms = 1 second
}


/* ===== PART 2: Watch list checklist (movies page) ===== */
var boxes = document.querySelectorAll('.watch input');   // all the checkboxes

function updateProgress(){
  var done = [];
  boxes.forEach(function(box){
    if (box.checked) { done.push(box.id); }              // remember which are ticked
  });

  localStorage.setItem('adw_watched', JSON.stringify(done));   // save in the browser
  document.getElementById('count').textContent = 'Watched ' + done.length + ' of ' + boxes.length;
  document.getElementById('bar').style.width = (done.length / boxes.length * 100) + '%';
}

if (boxes.length > 0) {
  var saved = JSON.parse(localStorage.getItem('adw_watched') || '[]');   // load saved ticks
  boxes.forEach(function(box){
    box.checked = saved.indexOf(box.id) > -1;            // tick the ones we saved before
    box.addEventListener('change', updateProgress);      // run updateProgress on every click
  });
  document.getElementById('reset').addEventListener('click', function(){
    boxes.forEach(function(box){ box.checked = false; });
    updateProgress();
  });
  updateProgress();
}


/* ===== PART 3: Cast filter buttons (cast page) ===== */
var buttons = document.querySelectorAll('.filters button');
var people  = document.querySelectorAll('.person');

buttons.forEach(function(button){
  button.addEventListener('click', function(){
    var group = button.dataset.group;                    // for example "xmen"

    buttons.forEach(function(b){ b.classList.remove('on'); });
    button.classList.add('on');                          // highlight the clicked button

    people.forEach(function(person){
      var show = (group === 'all' || person.dataset.group === group);
      person.style.display = show ? '' : 'none';         // show or hide the card
    });
  });
});
