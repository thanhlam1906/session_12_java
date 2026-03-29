function updateBatchEmployees() {
    // ÉP HỆ THỐNG LƯU TOÀN BỘ THAO TÁC TICK CHECKBOX TRƯỚC KHI CHẠY CODE
    SpreadsheetApp.flush();

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName("staff info");

    const CHECKBOX_COL = 15;
    // -------------------------------------------------------------

    const lastRow = sheet.getLastRow();
    if (lastRow < 3) return; // Nếu bảng chưa có dữ liệu thì dừng luôn

    // 1. LẤY DANH SÁCH CÁC DÒNG ĐƯỢC TÍCH CHECKBOX
    const checkboxRange = sheet.getRange(3, CHECKBOX_COL, lastRow - 2, 1);
    const checkboxValues = checkboxRange.getValues();
    let selectedRows = [];

    // Quét xem ô nào đang được tích
    for (let i = 0; i < checkboxValues.length; i++) {
        const val = checkboxValues[i][0];
        // Nới lỏng điều kiện: Nhận cả true (logic) và "TRUE" (chữ)
        if (val === true || val === "TRUE" || val === "true" || val == true) {
            selectedRows.push(i + 3);
        }
    }

    if (selectedRows.length === 0) {
        SpreadsheetApp.getUi().alert("⚠️ Hãy tích chọn (☑️) ít nhất 1 dòng nhân viên cần đồng bộ!");
        return;
    }

    const ui = SpreadsheetApp.getUi();
    const startResponse = ui.alert(
        "XÁC NHẬN ĐỒNG BỘ",
        `Bạn đã chọn ${selectedRows.length} nhân sự.\n\nHệ thống sẽ hỏi Tên Cũ của từng người để cập nhật Sơ đồ tổ chức.\n(Bạn có thể bỏ trống nếu người đó không cần đổi trên sơ đồ).\n\nTiếp tục?`,
        ui.ButtonSet.YES_NO
    );

    if (startResponse != ui.Button.YES) return;

    let peopleToUpdate = [];

    // 2. THU THẬP DỮ LIỆU & HỎI TÊN CŨ CỦA TỪNG NGƯỜI
    for (let i = 0; i < selectedRows.length; i++) {
        const row = selectedRows[i];

        // Đọc dữ liệu dựa theo config của bạn
        const id = sheet.getRange(row, CONFIG.COLS.ID).getValue();
        const newName = sheet.getRange(row, CONFIG.COLS.NAME).getValue();
        const dept = sheet.getRange(row, CONFIG.COLS.DEPT).getValue();
        const birth = sheet.getRange(row, CONFIG.COLS.BIRTH).getValue();
        const position = sheet.getRange(row, CONFIG.COLS.POSITION || 4).getValue();
        const company = sheet.getRange(row, CONFIG.COLS.COMPANY).getValue();
        const startDate = sheet.getRange(row, CONFIG.COLS.START_DATE).getValue();

        if (!id || id === "") {
            ui.alert(`⚠️ Bỏ qua dòng ${row} vì không có ID.`);
            continue;
        }

        const lastName = getLastName(newName);
        const nickName = `${lastName}.${dept}`;

        // Hộp thoại hỏi Tên Cũ
        const promptResponse = ui.prompt(
            `Nhân sự ${i + 1}/${selectedRows.length}: ${newName}`,
            `Nhập TÊN CŨ trên "Sơ đồ tổ chức" của ID [${id}].\n\n⚠️ Nếu bỏ trống ô này, hệ thống sẽ CHỈ cập nhật các file khác, KHÔNG cập nhật sơ đồ.`,
            ui.ButtonSet.OK_CANCEL
        );

        if (promptResponse.getSelectedButton() !== ui.Button.OK) {
            ui.alert("Đã hủy quá trình đồng bộ.");
            return;
        }

        const oldName = promptResponse.getResponseText().trim();

        peopleToUpdate.push({
            id: id,
            newName: newName,
            oldName: oldName,
            nickName: nickName,
            birth: birth,
            position: position,
            company: company,
            startDate: startDate
        });
    }

    if (peopleToUpdate.length === 0) {
        ui.alert("Không có dữ liệu hợp lệ để đồng bộ.");
        return;
    }

    ss.toast(`Đang đồng bộ cho ${peopleToUpdate.length} nhân sự. Vui lòng đợi...`, "Hệ thống", 30);

    // Gọi hàm CoreSync
    let logReport = coreSyncWithBonus(peopleToUpdate);

    // Tự động gỡ tick sau khi chạy xong
    checkboxRange.uncheck();

    ui.alert(`KẾT QUẢ CẬP NHẬT:\n\n${logReport.join("\n")}`);
}
