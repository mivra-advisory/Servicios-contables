
/* =========================================
   MIVRA ADVISORY - JAVASCRIPT
========================================= */


/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

// IMPORTANTE:
// Ingresar el número con código de país.
// Uruguay = 598
// Ejemplo ficticio: 59899123456

const WHATSAPP_NUMBER = "59895697610";

// Mensaje inicial compartido por WhatsApp y formulario.

const WHATSAPP_MESSAGE = "Hola, quiero más info";


/* =========================================
   INICIALIZACIÓN
========================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       WHATSAPP
    ===================================== */

    const whatsappLinks = document.querySelectorAll(".whatsapp-link");

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(WHATSAPP_MESSAGE);

    whatsappLinks.forEach(function (link) {

        link.href = whatsappURL;

    });


    /* =====================================
       MENÚ RESPONSIVE
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");

    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Cerrar menú" : "Abrir menú"
            );

        });


        // Cerrar el menú al seleccionar una sección.

        mainNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Abrir menú");

            });

        });

    }


    /* =====================================
       ANIMACIÓN SCROLL FADE IN
    ===================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.10,
                rootMargin: "0px 0px -35px 0px"
            }

        );

        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        // Compatibilidad con navegadores antiguos.

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    /* =====================================
       FORMULARIO - MENSAJE PREDEFINIDO
    ===================================== */

    const prefillCheckbox = document.getElementById("prefillMessage");

    const messageField = document.getElementById("message");


    if (prefillCheckbox && messageField) {

        prefillCheckbox.addEventListener("change", function () {

            if (prefillCheckbox.checked) {

                messageField.value = WHATSAPP_MESSAGE;

            } else {

                if (messageField.value === WHATSAPP_MESSAGE) {

                    messageField.value = "";

                }

            }

        });

    }


    /* =====================================
       CTA DE CADA SERVICIO
    ===================================== */

    const serviceLinks = document.querySelectorAll("[data-service]");

    serviceLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const service = link.dataset.service;

            if (messageField) {

                messageField.value =
                    WHATSAPP_MESSAGE + ". Me interesa: " + service + ".";

            }

        });

    });


    /* =====================================
       AÑO AUTOMÁTICO EN FOOTER
    ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =====================================
       FAQ - ACORDEÓN
       Permite mantener una pregunta abierta
       a la vez.
    ===================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (item.open) {

                faqItems.forEach(function (otherItem) {

                    if (otherItem !== item) {

                        otherItem.open = false;

                    }

                });

            }
           
        });

    });


});

/* =========================================
   MIVRA ADVISORY
   ENVÍO AJAX CON FORMSUBMIT
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        // Evitar el envío tradicional del formulario
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const formStatus = document.getElementById("formStatus");

        // Guardar el texto original del botón
        const originalButtonText = submitButton.innerHTML;

        // Evitar envíos duplicados
        if (submitButton.disabled) return;

        // Estado de envío
        submitButton.disabled = true;

        submitButton.innerHTML = "Enviando consulta...";

        formStatus.textContent = "Estamos procesando tu mensaje.";

        formStatus.style.color = "#24566A";

        try {

            // Recopilar los datos del formulario
            const formData = new FormData(contactForm);

            const data = Object.fromEntries(formData.entries());

            // Enviar mediante AJAX a FormSubmit
            const response = await fetch(contactForm.action, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                body: JSON.stringify(data)

            });

            // Interpretar respuesta
            const result = await response.json();

            // Verificar que FormSubmit confirme el envío
            if (
                response.ok &&
                (
                    result.success === "true" ||
                    result.success === true
                )
            ) {

                formStatus.textContent = "¡Mensaje enviado correctamente!";

                // Redirigir a la página de agradecimiento
                window.location.href = "gracias.html";

            } else {

                throw new Error(
                    result.message || "No se pudo enviar el formulario."
                );

            }

        } catch (error) {

            console.error("Error al enviar formulario:", error);

            formStatus.textContent =
                "No pudimos enviar tu consulta. Por favor, intentá nuevamente o contactanos por WhatsApp.";

            formStatus.style.color = "#B33A3A";

            // Restaurar botón
            submitButton.disabled = false;

            submitButton.innerHTML = originalButtonText;

        }

    });

}
