const timeElement = document.getElementById('time');
const dateElement = document.getElementById('date');

const shanghaiFormatter = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai',
  hour12: false,
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

function updateClock() {
  const now = new Date();
  const parts = shanghaiFormatter.formatToParts(now);
  const get = (type) => parts.find((part) => part.type === type)?.value ?? '';

  timeElement.textContent = `${get('hour')}:${get('minute')}`;
  dateElement.textContent = `${get('year')}/${get('month')}/${get('day')}`;
}

updateClock();
setInterval(updateClock, 1000);
