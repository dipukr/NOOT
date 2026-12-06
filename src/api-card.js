// Method picker for API reference sections (.method-picker): a dropdown of method signatures.
// Choosing one shows the .method-entry whose id matches the option's value and hides the others.
// The dropdown is hidden in the markup, so without JavaScript every entry stays visible.
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".method-picker").forEach(function (card) {
        var picker = card.querySelector("select");
        if (!picker) return;
        var entries = card.querySelectorAll(".method-entry");
        function showMethod() {
            entries.forEach(function (entry) {
                entry.hidden = entry.id !== picker.value;
            });
        }
        picker.addEventListener("change", showMethod);
        showMethod();
        picker.hidden = false;
    });
});
