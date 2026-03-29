function onOpen() {
    const ui = SpreadsheetApp.getUi();
    ui.createMenu('⚙️ CÔNG CỤ NHÂN SỰ')
        .addItem('Thêm Nhân Sự Mới', 'addNewStaff')
        .addSeparator()
        .addItem('Đồng bộ Nhân sự đã chọn (Tick ☑️)', 'updateBatchEmployees')
        .addToUi();
}

