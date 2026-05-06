const filterButtons = document.querySelectorAll(".filter-btn");
const scheduleCards = document.querySelectorAll(".schedule-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    scheduleCards.forEach((card) => {
      const subject = card.dataset.subject;

      if (filter === "all" || filter === subject) {
        card.style.display = "grid";
      } else {
        card.style.display = "none";
      }
    });
  });
});

const activeCount = document.getElementById("activeCount");
const nearestDeadline = document.getElementById("nearestDeadline");

const performanceTasks = [
  {
    subject: "국어",
    title: "문학 작품 발표",
    date: "2026-05-13"
  },
  {
    subject: "수학",
    title: "함수 그래프 탐구 보고서",
    date: "2026-05-17"
  },
  {
    subject: "영어",
    title: "영어 자기소개 스피치",
    date: "2026-05-21"
  },
  {
    subject: "과학",
    title: "과학 실험 결과 정리",
    date: "2026-05-28"
  }
];

activeCount.textContent = `${performanceTasks.length}개`;

const sortedTasks = performanceTasks.sort((a, b) => {
  return new Date(a.date) - new Date(b.date);
});

const firstTask = sortedTasks[0];
const month = Number(firstTask.date.split("-")[1]);
const day = Number(firstTask.date.split("-")[2]);

nearestDeadline.textContent = `${month}월 ${day}일`;