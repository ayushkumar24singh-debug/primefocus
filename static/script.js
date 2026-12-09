let seconds = 30 * 60,  timer = null;
seconds = 1800;
const display = document.getElementById("time");
const startBtn = document.getElementById("start");
function render() {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    display.textContent = `${m}:${s}`;
    document.title = `${m}:${s} - primefocus`;
}
startBtn.onclick = () => {
    if (timer) { clearInterval(timer); timer = null; startBtn.textContent = "Start";return;}
    startBtn.textContent = "Pause";
    timer = setInterval(() => {
        if (--seconds <= 0){ clearinterval(timer); timer = null;alert("Time's up!");}
        render();
    }, 1000);
};

document.querySelectorAll("[data-min]").forEach(b => b.onclick = () => {
    clearInterval(timer); timer = null;
    startBtn.textContent = "Start";
    seconds = b.dataset.min * 60;
    render();
});