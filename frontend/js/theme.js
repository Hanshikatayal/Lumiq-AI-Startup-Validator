document.addEventListener("DOMContentLoaded", function () {

    const themeButton =
        document.getElementById("themeToggle");


    /*
    =====================================================
    IF THIS PAGE DOES NOT HAVE A THEME BUTTON
    =====================================================
    */

    if (!themeButton) {

        console.log(
            "Lumiq theme button not found on this page."
        );

        return;

    }


    /*
    =====================================================
    UPDATE BUTTON
    =====================================================
    */

    function updateThemeButton() {

        const isLight =
            document.body.classList.contains(
                "light-mode"
            );


        if (isLight) {

            /*
            Current theme = LIGHT
            Button offers DARK MODE
            */

            themeButton.innerHTML =
                "☾ <span>Dark Mode</span>";

        }

        else {

            /*
            Current theme = DARK
            Button offers LIGHT MODE
            */

            themeButton.innerHTML =
                "☀️ <span>Light Mode</span>";

        }

    }


    /*
    =====================================================
    LOAD SAVED THEME
    =====================================================
    */

    const savedTheme =
        localStorage.getItem(
            "lumiqTheme"
        );


    if (savedTheme === "light") {

        document.body.classList.add(
            "light-mode"
        );

    }

    else {

        document.body.classList.remove(
            "light-mode"
        );

    }


    /*
    =====================================================
    UPDATE BUTTON ON PAGE LOAD
    =====================================================
    */

    updateThemeButton();


    /*
    =====================================================
    THEME TOGGLE
    =====================================================
    */

    themeButton.addEventListener(
        "click",
        function () {


            document.body.classList.toggle(
                "light-mode"
            );


            const isLight =
                document.body.classList.contains(
                    "light-mode"
                );


            if (isLight) {

                localStorage.setItem(
                    "lumiqTheme",
                    "light"
                );

            }

            else {

                localStorage.setItem(
                    "lumiqTheme",
                    "dark"
                );

            }


            updateThemeButton();

        }
    );

});