const STATUS_MESSAGES = [
  'سفارش شما ثبت شد.',
  'رستوران در حال آماده‌سازی سفارش شماست.',
  'پیک در راه است.',
  'سفارش تحویل داده شد. نوش جان!'
];

const steps = document.querySelectorAll('.step');
const progress = document.getElementById('progress');
const statusText = document.getElementById('status-text');
const nextBtn = document.getElementById('next-btn');
const resetBtn = document.getElementById('reset-btn');

let currentStep = 0;

const CIRCLE_BASE = 'step-circle flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors duration-500';
const CIRCLE_STYLES = {
  done: 'bg-green-500 border-green-500 text-white',
  active: 'bg-orange-500 border-orange-500 text-white',
  upcoming: 'bg-white border-gray-300 text-gray-400'
};
const LABEL_STYLES = {
  done: 'text-green-700',
  active: 'text-orange-600 font-bold',
  upcoming: 'text-gray-400'
};

const PULSE_RING = '<span class="absolute inset-0 rounded-full bg-orange-400 opacity-60 animate-ping" aria-hidden="true"></span>';

const CHECK_ICON = `
  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
  </svg>`;

function render() {
  steps.forEach((step, index) => {
    const circle = step.querySelector('.step-circle');
    const label = step.querySelector('.step-label');
    const state = index < currentStep ? 'done' : index === currentStep ? 'active' : 'upcoming';

    circle.className = `${CIRCLE_BASE} ${CIRCLE_STYLES[state]}`;
    label.className = `step-label mt-2 text-xs ${LABEL_STYLES[state]}`;
    const number = `<span class="step-number relative text-sm font-bold">${(index + 1).toLocaleString('fa-IR')}</span>`;
    if (state === 'done') {
      circle.innerHTML = CHECK_ICON;
      circle.classList.add('animate-pop');
    } else if (state === 'active') {
      circle.innerHTML = PULSE_RING + number;
      circle.classList.add('relative', 'animate-pop', 'ring-4', 'ring-orange-100');
    } else {
      circle.innerHTML = number;
    }

    if (state === 'active') {
      step.setAttribute('aria-current', 'step');
    } else {
      step.removeAttribute('aria-current');
    }
  });

  progress.style.width = `${(currentStep / (steps.length - 1)) * 100}%`;
  statusText.textContent = STATUS_MESSAGES[currentStep];

  const isLast = currentStep === steps.length - 1;
  nextBtn.disabled = isLast;
  nextBtn.textContent = isLast ? 'سفارش تحویل شد' : 'مرحله‌ی بعد';
}

nextBtn.addEventListener('click', () => {
  if (currentStep < steps.length - 1) {
    currentStep += 1;
    render();
  }
});

resetBtn.addEventListener('click', () => {
  currentStep = 0;
  render();
});

render();
