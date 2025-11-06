function selectGender(gender) {
  localStorage.setItem('gender', gender);
  window.location.href = 'body.html';
}

function selectBodyPart(part) {
  localStorage.setItem('bodyPart', part);
  window.location.href = 'exercises.html';
}

const exercises = {
  Arms: [
    { name: 'Bicep Curl', description: 'Hold dumbbells in each hand, curl your arms upward toward your shoulders, then slowly lower them back down.', page: 'bicep-curl.html' },
    { name: 'Tricep Dip', description: 'Place your hands on a bench behind you, lower your body by bending your elbows, then push back up.', page: 'tricep-dip.html' }
  ],
  Legs: [
    { name: 'Squat', description: 'Stand with feet shoulder-width apart, bend your knees to lower your hips, then push back up.', page: 'squat.html' },
    { name: 'Lunges', description: 'Step forward with one leg, lower your body until both knees are bent at 90°, then return to standing.', page: 'lunges.html' }
  ],
  Chest: [
    { name: 'Push-Up', description: 'Lower and raise your body using your arms while keeping your body straight.', page: 'pushup.html' },
    { name: 'Chest Press', description: 'Lie on a bench, press dumbbells or a barbell upward from chest level, then lower slowly.', page: 'chest-press.html' }
  ],
  Back: [
    { name: 'Pull-Up', description: 'Hang from a bar with palms facing forward, pull your body upward until your chin passes the bar.', page: 'pullup.html' },
    { name: 'Deadlift', description: 'Lift a barbell from the ground by hinging at your hips and keeping your back straight.', page: 'deadlift.html' }
  ]
};

if (window.location.pathname.includes('exercises.html')) {
  const part = localStorage.getItem('bodyPart');
  document.getElementById('bodyPartName').textContent = part;
  const list = document.getElementById('exerciseList');

  exercises[part].forEach(ex => {
    const div = document.createElement('div');
    div.className = 'exercise-item';
    div.innerHTML = `<h3>${ex.name}</h3><p>${ex.description}</p>`;
    div.onclick = () => {
      window.location.href = ex.page;
    };
    list.appendChild(div);
  });
}