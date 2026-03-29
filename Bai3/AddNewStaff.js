/**
 * AddNewStaff.js
 * Thêm nhân viên mới vào sheet Staff Info + đẩy vào 3 sheet thưởng.
 */

function addNewStaff() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName("staff info");
    const ui = SpreadsheetApp.getUi();

    // ============================================================
    // 1. NHẬP THÔNG TIN NHÂN VIÊN MỚI
    // ============================================================

    const nameResp = ui.prompt("THÊM NHÂN SỰ MỚI", "Nhập TÊN nhân viên:", ui.ButtonSet.OK_CANCEL);
    if (nameResp.getSelectedButton() !== ui.Button.OK) return;
    const newName = nameResp.getResponseText().trim();
    if (!newName) { ui.alert("⚠️ Tên không được để trống."); return; }

    const companyResp = ui.prompt("THÊM NHÂN SỰ MỚI", `Nhập CÔNG TY cho "${newName}" (VD: ADD, VPA, ASG):`, ui.ButtonSet.OK_CANCEL);
    if (companyResp.getSelectedButton() !== ui.Button.OK) return;
    const company = companyResp.getResponseText().trim().toUpperCase();
    if (!company) { ui.alert("⚠️ Công ty không được để trống."); return; }

    const deptResp = ui.prompt("THÊM NHÂN SỰ MỚI", `Nhập PHÒNG BAN cho "${newName}":`, ui.ButtonSet.OK_CANCEL);
    if (deptResp.getSelectedButton() !== ui.Button.OK) return;
    const dept = deptResp.getResponseText().trim();

    const positionResp = ui.prompt("THÊM NHÂN SỰ MỚI", `Nhập CHỨC VỤ cho "${newName}" (VD: STAFF, INTERN, MANAGER):`, ui.ButtonSet.OK_CANCEL);
    if (positionResp.getSelectedButton() !== ui.Button.OK) return;
    const position = positionResp.getResponseText().trim().toUpperCase();

    const startDateResp = ui.prompt("THÊM NHÂN SỰ MỚI", `Nhập NGÀY VÀO CÔNG TY cho "${newName}" (DD/MM/YYYY):`, ui.ButtonSet.OK_CANCEL);
    if (startDateResp.getSelectedButton() !== ui.Button.OK) return;
    const startDateStr = startDateResp.getResponseText().trim();

    // Parse ngày DD/MM/YYYY
    let startDate = null;
    if (startDateStr) {
        const parts = startDateStr.split("/");
        if (parts.length === 3) {
            startDate = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
        }
    }

    const idResp = ui.prompt("THÊM NHÂN SỰ MỚI", `Nhập MÃ ID cho "${newName}" (VD: ADD.000-200.STF.01):`, ui.ButtonSet.OK_CANCEL);
    if (idResp.getSelectedButton() !== ui.Button.OK) return;
    const id = idResp.getResponseText().trim();
    if (!id) { ui.alert("⚠️ Mã ID không được để trống."); return; }

    // ============================================================
    // 2. XÁC NHẬN TRƯỚC KHI THÊM
    // ============================================================

    const confirmMsg = `Xác nhận thêm nhân sự mới:\n\n` +
        `📋 Tên: ${newName}\n` +
        `🏢 Công ty: ${company}\n` +
        `📂 Phòng ban: ${dept}\n` +
        `💼 Chức vụ: ${position}\n` +
        `📅 Ngày vào: ${startDateStr || "(trống)"}\n` +
        `🆔 ID: ${id}\n\n` +
        `Tiếp tục?`;

    const confirm = ui.alert("XÁC NHẬN", confirmMsg, ui.ButtonSet.YES_NO);
    if (confirm !== ui.Button.YES) {
        ui.alert("Đã hủy.");
        return;
    }

    // ============================================================
    // 3. GHI VÀO SHEET STAFF INFO
    // ============================================================

    const newRow = sheet.getLastRow() + 1;
    sheet.getRange(newRow, CONFIG.COLS.ID).setValue(id);
    sheet.getRange(newRow, CONFIG.COLS.NAME).setValue(newName);
    sheet.getRange(newRow, CONFIG.COLS.COMPANY).setValue(company);
    sheet.getRange(newRow, CONFIG.COLS.DEPT).setValue(dept);
    sheet.getRange(newRow, CONFIG.COLS.POSITION).setValue(position);
    if (startDate) {
        sheet.getRange(newRow, CONFIG.COLS.START_DATE).setValue(startDate);
    }

    // ============================================================
    // 4. ĐẨY VÀO 3 SHEET THƯỞNG
    // ============================================================

    ss.toast("Đang thêm nhân viên vào các sheet thưởng...", "Hệ thống", 15);

    const person = {
        id: id,
        newName: newName,
        company: company,
        position: position,
        startDate: startDate
    };

    let bonusLog = addStaffToBonus(person);

    // ============================================================
    // 5. HIỂN THỊ KẾT QUẢ
    // ============================================================

    const result = [
        `✅ Đã thêm "${newName}" vào sheet Staff Info (dòng ${newRow}).`,
        "",
        "--- KẾT QUẢ THƯỞNG ---",
        ...bonusLog
    ];

    ui.alert(`KẾT QUẢ:\n\n${result.join("\n")}`);
}
