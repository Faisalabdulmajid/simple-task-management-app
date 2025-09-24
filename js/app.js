// Task Management App - JavaScript
class TaskManager {
  constructor() {
    this.tasks = this.loadTasks();
    this.currentFilter = "all";
    this.editingTaskId = null;
    this.initializeEventListeners();
    this.renderTasks();
    this.updateTaskStats();
  }

  // Initialize all event listeners
  initializeEventListeners() {
    // Task form submission
    document.getElementById("taskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.addTask();
    });

    // Search functionality
    document.getElementById("searchInput").addEventListener("input", (e) => {
      this.searchTasks(e.target.value);
    });

    // Filter buttons
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.setFilter(e.target.dataset.filter);
      });
    });

    // Modal functionality
    document.getElementById("editTaskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.saveEditedTask();
    });

    document.getElementById("cancelEdit").addEventListener("click", () => {
      this.closeEditModal();
    });

    document.querySelector(".close").addEventListener("click", () => {
      this.closeEditModal();
    });

    // Close modal when clicking outside
    document.getElementById("editModal").addEventListener("click", (e) => {
      if (e.target.id === "editModal") {
        this.closeEditModal();
      }
    });

    // Set default due date to today
    this.setDefaultDueDate();
  }

  // Set default due date to today
  setDefaultDueDate() {
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("taskDueDate").value = today;
  }

  // Generate unique ID for tasks
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Add new task
  addTask() {
    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const priority = document.getElementById("taskPriority").value;
    const dueDate = document.getElementById("taskDueDate").value;

    if (!title) {
      alert("Judul tugas tidak boleh kosong!");
      return;
    }

    const task = {
      id: this.generateId(),
      title,
      description,
      priority,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.tasks.unshift(task);
    this.saveTasks();
    this.renderTasks();
    this.updateTaskStats();
    this.clearForm();
    this.showNotification("Tugas berhasil ditambahkan!", "success");
  }

  // Clear form inputs
  clearForm() {
    document.getElementById("taskForm").reset();
    document.getElementById("taskPriority").value = "medium";
    this.setDefaultDueDate();
  }

  // Edit task
  editTask(taskId) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (!task) return;

    this.editingTaskId = taskId;

    // Populate edit form
    document.getElementById("editTaskTitle").value = task.title;
    document.getElementById("editTaskDescription").value =
      task.description || "";
    document.getElementById("editTaskPriority").value = task.priority;
    document.getElementById("editTaskDueDate").value = task.dueDate || "";

    // Show modal
    document.getElementById("editModal").style.display = "block";
  }

  // Save edited task
  saveEditedTask() {
    const title = document.getElementById("editTaskTitle").value.trim();
    const description = document
      .getElementById("editTaskDescription")
      .value.trim();
    const priority = document.getElementById("editTaskPriority").value;
    const dueDate = document.getElementById("editTaskDueDate").value;

    if (!title) {
      alert("Judul tugas tidak boleh kosong!");
      return;
    }

    const taskIndex = this.tasks.findIndex((t) => t.id === this.editingTaskId);
    if (taskIndex === -1) return;

    this.tasks[taskIndex] = {
      ...this.tasks[taskIndex],
      title,
      description,
      priority,
      dueDate,
      updatedAt: new Date().toISOString(),
    };

    this.saveTasks();
    this.renderTasks();
    this.updateTaskStats();
    this.closeEditModal();
    this.showNotification("Tugas berhasil diperbarui!", "success");
  }

  // Close edit modal
  closeEditModal() {
    document.getElementById("editModal").style.display = "none";
    this.editingTaskId = null;
  }

  // Delete task
  deleteTask(taskId) {
    if (!confirm("Apakah Anda yakin ingin menghapus tugas ini?")) {
      return;
    }

    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);

    // Add animation class
    if (taskElement) {
      taskElement.classList.add("removing");

      // Remove task after animation
      setTimeout(() => {
        this.tasks = this.tasks.filter((task) => task.id !== taskId);
        this.saveTasks();
        this.renderTasks();
        this.updateTaskStats();
        this.showNotification("Tugas berhasil dihapus!", "success");
      }, 300);
    }
  }

  // Toggle task completion
  toggleComplete(taskId) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (!task) return;

    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date().toISOString() : null;

    this.saveTasks();
    this.renderTasks();
    this.updateTaskStats();

    const status = task.completed ? "selesai" : "belum selesai";
    this.showNotification(`Tugas ditandai sebagai ${status}!`, "success");
  }

  // Set filter
  setFilter(filter) {
    this.currentFilter = filter;

    // Update active filter button
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.remove("active");
    });
    document.querySelector(`[data-filter="${filter}"]`).classList.add("active");

    this.renderTasks();
  }

  // Search tasks
  searchTasks(query) {
    this.renderTasks(query.toLowerCase());
  }

  // Get filtered tasks
  getFilteredTasks(searchQuery = "") {
    let filtered = this.tasks;

    // Apply status filter
    if (this.currentFilter === "completed") {
      filtered = filtered.filter((task) => task.completed);
    } else if (this.currentFilter === "pending") {
      filtered = filtered.filter((task) => !task.completed);
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery) ||
          task.description.toLowerCase().includes(searchQuery)
      );
    }

    return filtered;
  }

  // Check if task is overdue
  isOverdue(dueDate) {
    if (!dueDate) return false;
    const today = new Date();
    const due = new Date(dueDate);
    return due < today;
  }

  // Format date
  formatDate(dateString) {
    if (!dateString) return "";

    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Besok";
    if (diffDays === -1) return "Kemarin";
    if (diffDays < 0) return `${Math.abs(diffDays)} hari yang lalu`;
    if (diffDays > 0) return `${diffDays} hari lagi`;

    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  // Render tasks
  renderTasks(searchQuery = "") {
    const taskList = document.getElementById("taskList");
    const emptyState = document.getElementById("emptyState");
    const filteredTasks = this.getFilteredTasks(searchQuery);

    if (filteredTasks.length === 0) {
      taskList.style.display = "none";
      emptyState.style.display = "block";

      if (searchQuery) {
        emptyState.innerHTML = `
                    <i class="fas fa-search"></i>
                    <h3>Tidak ada hasil</h3>
                    <p>Tidak ditemukan tugas yang sesuai dengan pencarian "${searchQuery}"</p>
                `;
      } else if (this.currentFilter === "completed") {
        emptyState.innerHTML = `
                    <i class="fas fa-check-circle"></i>
                    <h3>Belum ada tugas selesai</h3>
                    <p>Selesaikan beberapa tugas untuk melihatnya di sini!</p>
                `;
      } else if (this.currentFilter === "pending") {
        emptyState.innerHTML = `
                    <i class="fas fa-clock"></i>
                    <h3>Semua tugas sudah selesai!</h3>
                    <p>Hebat! Tidak ada tugas yang belum selesai.</p>
                `;
      } else {
        emptyState.innerHTML = `
                    <i class="fas fa-clipboard-list"></i>
                    <h3>Belum ada tugas</h3>
                    <p>Tambahkan tugas pertama Anda untuk memulai!</p>
                `;
      }
      return;
    }

    taskList.style.display = "flex";
    emptyState.style.display = "none";

    taskList.innerHTML = filteredTasks
      .map((task) => {
        const isOverdue = this.isOverdue(task.dueDate) && !task.completed;
        const formattedDate = this.formatDate(task.dueDate);

        return `
                <div class="task-item ${
                  task.completed ? "completed" : ""
                }" data-task-id="${task.id}">
                    <div class="task-header">
                        <div class="task-info">
                            <h3 class="task-title">${this.escapeHtml(
                              task.title
                            )}</h3>
                            ${
                              task.description
                                ? `<p class="task-description">${this.escapeHtml(
                                    task.description
                                  )}</p>`
                                : ""
                            }
                            <div class="task-meta">
                                <span class="task-priority priority-${
                                  task.priority
                                }">
                                    ${this.getPriorityText(task.priority)}
                                </span>
                                ${
                                  task.dueDate
                                    ? `
                                    <span class="task-due-date ${
                                      isOverdue ? "overdue" : ""
                                    }">
                                        <i class="fas fa-calendar"></i>
                                        ${formattedDate}
                                    </span>
                                `
                                    : ""
                                }
                            </div>
                        </div>
                        <div class="task-actions">
                            <button class="action-btn complete-btn" onclick="taskManager.toggleComplete('${
                              task.id
                            }')" 
                                    title="${
                                      task.completed
                                        ? "Tandai belum selesai"
                                        : "Tandai selesai"
                                    }">
                                <i class="fas fa-${
                                  task.completed ? "undo" : "check"
                                }"></i>
                            </button>
                            <button class="action-btn edit-btn" onclick="taskManager.editTask('${
                              task.id
                            }')" 
                                    title="Edit tugas">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete-btn" onclick="taskManager.deleteTask('${
                              task.id
                            }')" 
                                    title="Hapus tugas">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
      })
      .join("");
  }

  // Get priority text
  getPriorityText(priority) {
    const priorities = {
      low: "Rendah",
      medium: "Sedang",
      high: "Tinggi",
    };
    return priorities[priority] || "Sedang";
  }

  // Update task statistics
  updateTaskStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((task) => task.completed).length;
    const pending = total - completed;

    let text = "";
    if (this.currentFilter === "all") {
      text = `${total} tugas (${completed} selesai, ${pending} belum)`;
    } else if (this.currentFilter === "completed") {
      text = `${completed} tugas selesai`;
    } else if (this.currentFilter === "pending") {
      text = `${pending} tugas belum selesai`;
    }

    document.getElementById("taskCount").textContent = text;
  }

  // Show notification
  showNotification(message, type = "info") {
    // Create notification element
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
            <i class="fas fa-${
              type === "success" ? "check-circle" : "info-circle"
            }"></i>
            <span>${message}</span>
        `;

    // Add notification styles
    Object.assign(notification.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      background: type === "success" ? "#51cf66" : "#339af0",
      color: "white",
      padding: "15px 20px",
      borderRadius: "10px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
      zIndex: "10000",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "0.9rem",
      fontWeight: "500",
      transform: "translateX(100%)",
      transition: "transform 0.3s ease",
    });

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = "translateX(0)";
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = "translateX(100%)";
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  // Escape HTML to prevent XSS
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Save tasks to localStorage
  saveTasks() {
    try {
      localStorage.setItem("taskManagerTasks", JSON.stringify(this.tasks));
    } catch (error) {
      console.error("Error saving tasks:", error);
      this.showNotification("Gagal menyimpan tugas", "error");
    }
  }

  // Load tasks from localStorage
  loadTasks() {
    try {
      const saved = localStorage.getItem("taskManagerTasks");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error loading tasks:", error);
      return [];
    }
  }

  // Export tasks as JSON
  exportTasks() {
    const dataStr = JSON.stringify(this.tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(dataBlob);
    link.download = `tasks-${new Date().toISOString().split("T")[0]}.json`;
    link.click();

    this.showNotification("Tugas berhasil diekspor!", "success");
  }

  // Import tasks from JSON file
  importTasks(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedTasks = JSON.parse(e.target.result);
        if (Array.isArray(importedTasks)) {
          this.tasks = [...this.tasks, ...importedTasks];
          this.saveTasks();
          this.renderTasks();
          this.updateTaskStats();
          this.showNotification(
            `${importedTasks.length} tugas berhasil diimpor!`,
            "success"
          );
        } else {
          throw new Error("Format file tidak valid");
        }
      } catch (error) {
        console.error("Error importing tasks:", error);
        this.showNotification(
          "Gagal mengimpor tugas. Periksa format file.",
          "error"
        );
      }
    };
    reader.readAsText(file);
  }

  // Clear all tasks
  clearAllTasks() {
    if (
      confirm(
        "Apakah Anda yakin ingin menghapus SEMUA tugas? Tindakan ini tidak dapat dibatalkan!"
      )
    ) {
      this.tasks = [];
      this.saveTasks();
      this.renderTasks();
      this.updateTaskStats();
      this.showNotification("Semua tugas berhasil dihapus!", "success");
    }
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.taskManager = new TaskManager();

  // Add keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    // Ctrl/Cmd + N to focus on new task input
    if ((e.ctrlKey || e.metaKey) && e.key === "n") {
      e.preventDefault();
      document.getElementById("taskTitle").focus();
    }

    // Escape to close modal
    if (e.key === "Escape") {
      taskManager.closeEditModal();
    }
  });

  // Add export/import functionality (optional)
  console.log("Task Manager App initialized successfully!");
  console.log("Available methods:");
  console.log("- taskManager.exportTasks() - Export tasks to JSON file");
  console.log("- taskManager.clearAllTasks() - Clear all tasks");
});
