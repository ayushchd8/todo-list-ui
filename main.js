// Handles submission of the "Add a task" form.
//
// At this stage the handler only captures the entered values and logs them to
// the browser console — it stops the browser from reloading the page, which is
// the default behaviour when a form is submitted.

document.addEventListener("DOMContentLoaded", function () {
  var form = document.querySelector(".task-form");
  var titleInput = document.getElementById("task-title");
  var dueInput = document.getElementById("task-due");
  var prioritySelect = document.getElementById("task-priority");

  if (!form) {
    console.error("Task form not found — nothing to wire up.");
    return;
  }

  form.addEventListener("submit", function (event) {
    // Stop the browser from reloading the page on submit.
    event.preventDefault();

    var title = titleInput.value.trim();
    var dueDate = dueInput.value;
    var priority = prioritySelect.value;

    if (title === "") {
      console.warn("Submission ignored: the task name is empty.");
      return;
    }

    // Log the captured input values.
    console.log("Task submitted:", title);
    console.log({
      task: title,
      dueDate: dueDate || null,
      priority: priority,
    });

    form.reset();
    titleInput.focus();
  });
});
