const fareTable = {
      'City A|City B': 250,
      'City A|City C': 320,
      'City A|City D': 420,
      'City B|City C': 180,
      'City B|City D': 300,
      'City C|City D': 220
};
    
    const fromEl = document.getElementById('from');
    const toEl = document.getElementById('to');
    const seatsEl = document.getElementById('seats');
    const passengerListEl = document.getElementById('passengerList');
    const fareAmountEl = document.getElementById('fareAmount');
    const calculateBtn = document.getElementById('calculateBtn');
    const bookingForm = document.getElementById('bookingForm');

    const ticketEl = document.getElementById('ticket');
const pnrEl = document.getElementById('pnr');
    

// set today's date as min
document.getElementById('date').min = new Date().toISOString().split("T")[0];

//disable same value in from and to
function updateToOptions() {
  const from = fromEl.value;
  Array.from(toEl.options).forEach(opt => {
    opt.disabled = (opt.value === from);
  });

  // If currently selected "to" is same as "from", reset it
  if (toEl.value === from) {
    toEl.selectedIndex = 0;
  }
}

fromEl.addEventListener('change', () => {
  fareAmountEl.textContent = '₹0';
  updateToOptions();
});

toEl.addEventListener('change', () => fareAmountEl.textContent = '₹0');

// initialize on load
updateToOptions();



    
function routeKey(from, to){
      return from + '|' + to;
}
    
function getPerSeatFare(from, to){
      const key = routeKey(from,to);
      return fareTable[key] || 199; // default fare
}
    
function updatePassengers(){
      const n = Math.max(1, Math.min(6, parseInt(seatsEl.value) || 1));
      passengerListEl.innerHTML = '';
      for(let i=1;i<=n;i++){
        const div = document.createElement('div');
        div.className = 'passenger';
        div.innerHTML = `<input placeholder="Passenger ${i} name" required /> <input type="number" placeholder='Age'  min="1" max="120" required style='width:90px' />`;
        passengerListEl.appendChild(div);
      }
}
    
seatsEl.addEventListener('input', () => {
  updatePassengers();
  fareAmountEl.textContent = '₹0';
});
fromEl.addEventListener('change', ()=>fareAmountEl.textContent='₹0');
toEl.addEventListener('change', () => fareAmountEl.textContent = '₹0');
    
calculateBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      const from = fromEl.value;
      const to = toEl.value;

      if(from === to){
        alert('From and To cannot be the same.');
        return;
      }
      const perSeat = getPerSeatFare(from,to);
      const seats = Math.max(1, Math.min(6, parseInt(seatsEl.value)||1));
      const total = perSeat * seats;
      fareAmountEl.textContent = '₹' + total;
});
    
bookingForm.addEventListener('submit', function(e){
      e.preventDefault();
      const from = fromEl.value; const to = toEl.value;
      if(from===to){alert('Choose different From/To');return}
      const date = document.getElementById('date').value;
      if(!date){alert('Pick a date');return}
      const time = document.getElementById('time').value;
      const seats = Math.max(1, Math.min(6, parseInt(seatsEl.value)||1));

      // collect passengers
      const passengerInputs = passengerListEl.querySelectorAll('.passenger');
      const passengers = [];
      passengerInputs.forEach((wrap, idx)=>{
        const name = wrap.querySelector('input').value.trim() || `Passenger ${idx+1}`;
        const age = wrap.querySelectorAll('input')[1].value.trim() || '—';
        passengers.push({name,age});
      });

      const perSeat = getPerSeatFare(from,to);
      const totalFare = perSeat * seats;

      // generate a simple PNR
      const pnr = 'PNR' + Math.random().toString(36).slice(2,8).toUpperCase();
      pnrEl.textContent = pnr;

      // fill ticket
      document.getElementById('t-route').textContent = from + ' → ' + to;
      document.getElementById('t-date').textContent = (new Date(date)).toDateString();
      document.getElementById('t-time').textContent = time;
      document.getElementById('t-seats').textContent = seats;
      document.getElementById('t-fare').textContent = '₹' + totalFare;

      const tpl = passengers.map((p,i)=>`<li>${i+1}. ${p.name} (Age: ${p.age})</li>`).join('');
      document.getElementById('t-passengers').innerHTML = tpl;

      fareAmountEl.textContent = '₹' + totalFare;
      ticketEl.style.display = 'block';

      // scroll to preview
      ticketEl.scrollIntoView({behavior:'smooth',block:'center'});
    });

    document.getElementById('printBtn').addEventListener('click', function(){
      // print only ticket area
      const original = document.body.innerHTML;
      const ticketHtml = document.querySelector('.ticket').outerHTML;
      const header = `<div style='text-align:center;margin-bottom:12px'><h2>BlueLine Travels</h2></div>`;
      document.body.innerHTML = header + ticketHtml;
      window.print();
      window.location.reload();
    });

    // initialize
updatePassengers();
    