const logoutButton = document.getElementById("staffLogout");
logoutButton.addEventListener("click", async () => {
    const status = document.getElementById("logoutStatus");
    logoutButton.disabled = true;
    status.textContent = "กำลังออกจากระบบ…";
    try {
        const response = await fetch(`${window.API_BASE}/api/logout`, { method: "POST", credentials: "include" });
        if (!response.ok) throw new Error("Logout failed");
        sessionStorage.removeItem("admin_auth");
        location.assign("/login.html");
    } catch {
        status.textContent = "ออกจากระบบไม่สำเร็จ ลองอีกครั้ง";
        logoutButton.disabled = false;
    }
});
