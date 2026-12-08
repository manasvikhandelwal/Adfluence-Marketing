
/* =====================================================
   ADfluence MARKETING - MAIN JAVASCRIPT
   This file controls website interactions and functions.
===================================================== */


/* =====================================================
   1. WEBSITE SETTINGS
===================================================== */

(function () {

    const CFG = {
        MODE: "gmail",
        API: "/api/contact",
        EMAIL: "adfluencemarketing.team@gmail.com",
        WA: "",
        INSTAGRAM: "https://instagram.com/adfluence.marketing.in",
        FACEBOOK: ""
    };


    /* =====================================================
       2. SERVICE PRICES
    ===================================================== */

    const PRICES = {
        web: "",
        logo: "",
        brand: "",
        gbp: "",
        ads: ""
    };


    /* =====================================================
       3. HELPER FUNCTION
       Finds an HTML element using its ID.
    ===================================================== */

    function $(id) {
        return document.getElementById(id);
    }


    /* =====================================================
       4. SERVICES MOVING TEXT
       Creates the moving services text in the website.
    ===================================================== */

    const services = [
        "Website development",
        "Social media management",
        "SEO",
        "Google Business Profile",
        "Meta Ads",
        "Google Ads",
        "Branding",
        "Graphic design",
        "Content creation"
    ];

    $("track").innerHTML = services.concat(services)
        .map(function (service) {
            return "<span>" + service + " ✦</span>";
        })
        .join("");


    /* =====================================================
       5. DISPLAY SERVICE PRICES
    ===================================================== */

    document.querySelectorAll("[data-price]").forEach(function (element) {

        const price = PRICES[element.getAttribute("data-price")];

        element.textContent = price
            ? "Starting at " + price
            : "Custom quote";

    });


    /* =====================================================
       6. SOCIAL MEDIA AND EMAIL LINKS
    ===================================================== */

    $("igLink").href = CFG.INSTAGRAM;


    // WhatsApp button
    if (/^\d{10,15}$/.test(CFG.WA)) {

        const whatsappButton = $("waBtn");

        whatsappButton.href =
            "https://wa.me/" +
            CFG.WA +
            "?text=" +
            encodeURIComponent(
                "Hi Adfluence Marketing, I’d like to know more about your services."
            );

        whatsappButton.hidden = false;
    }


    // Facebook button
    if (CFG.FACEBOOK) {

        const facebookLink = $("fbLink");

        facebookLink.href = CFG.FACEBOOK;
        facebookLink.hidden = false;
    }


    // Email links
    ["mailLink", "mailLink2"].forEach(function (id) {

        const emailLink = $(id);

        emailLink.href = "mailto:" + CFG.EMAIL;
        emailLink.textContent = CFG.EMAIL;

    });


    /* =====================================================
       7. SERVICE DETAILS
       Information displayed when someone clicks a service.
    ===================================================== */

    const D = {

        web: [
            "Website Design & Development",

            "For businesses that need a professional online home that clearly explains their offer and makes it simple for customers to get in touch.",

            [
                "A responsive design tailored to your business and customers",
                "Core pages such as Home, About, Services and Contact",
                "Clear calls to action with WhatsApp, phone or enquiry links",
                "Basic on-page setup and help getting the site ready to launch"
            ],

            "Your logo, brand preferences, photos and a short outline of your business, services and contact details."
        ],


        soc: [
            "Social Media Management",

            "For businesses that want an active, polished social presence without having to plan every post themselves.",

            [
                "A content plan and posting calendar shaped around your goals",
                "Branded posts and stories for Instagram and Facebook",
                "Captions and relevant hashtags",
                "Reel editing using footage you provide",
                "A consistent publishing schedule agreed with you"
            ],

            "Your logo, photos and video clips, brand information, and details of upcoming offers or events."
        ],


        seo: [
            "SEO & Google Business Profile",

            "For local businesses that want accurate, helpful information to appear when nearby customers search on Google.",

            [
                "Google Business Profile setup or optimisation",
                "Accurate business hours, contact details, services and service area",
                "Local SEO essentials for your website and business listings",
                "Guidance on keeping your profile and information up to date"
            ],

            "Your business name, address or service area, hours, contact details, services and photos."
        ],


        ads: [
            "Meta & Google Ads",

            "For businesses ready to promote an offer, reach a defined audience or generate more enquiries through paid advertising.",

            [
                "Campaign planning and setup on Meta platforms or Google",
                "Audience, objective and ad budget planning",
                "Ad creative and copy coordination",
                "Ongoing checks and optimisation",
                "Clear updates on campaign performance"
            ],

            "Your campaign goal, target location and monthly ad budget. Advertising spend is paid to the platform separately from our service fee."
        ],


        brand: [
            "Branding & Graphic Design",

            "For new businesses or growing brands that need a distinctive, consistent look across their customer touchpoints.",

            [
                "A logo direction designed around your business",
                "A considered colour palette and font pairing",
                "Social media and promotional design assets",
                "A simple guide to help keep your visuals consistent"
            ],

            "Your business name, what you offer, who you serve and examples of styles or brands you like."
        ],


        con: [
            "Content Creation",

            "For businesses that know what they want to say but need help turning it into polished, ready-to-publish content.",

            [
                "Post ideas and captions shaped around your message",
                "Branded graphics for announcements, offers and campaigns",
                "Reels edited from footage you provide",
                "Assets sized for the platforms you use"
            ],

            "Your key message, brand assets, product or event information, and any photos or video clips to include."
        ]

    };


    /* =====================================================
       8. CREATE HTML LIST
       Converts an array into an HTML bullet list.
    ===================================================== */

    function li(items) {

        return (
            "<ul>" +
            items.map(function (item) {
                return "<li>" + item + "</li>";
            }).join("") +
            "</ul>"
        );

    }


    /* =====================================================
       9. SERVICE AND PROJECT POPUP ELEMENTS
    ===================================================== */

    const dl = $("dlg");
    const fd = $("fdlg");
    const form = $("enq");

    let openedAt = Date.now();


    /* =====================================================
       10. PORTFOLIO PROJECT DETAILS
    ===================================================== */

    const W = {

        nobu: [
            "Nobu Hotel Goa",

            "A luxury hospitality website designed to introduce Nobu Hotel Goa and communicate its coastal setting, accommodation, dining, wellness and experiences.",

            [
                "Hospitality-focused homepage and navigation",
                "Editorial presentation of hotel experiences and amenities",
                "Visual storytelling through large destination and lifestyle imagery"
            ]
        ],


        gaurangi: [
            "Gaurangi Sharan",

            "A fashion and beauty portfolio website designed around strong visual imagery and clear navigation across editorial, fashion films and makeup work.",

            [
                "Image-led editorial homepage",
                "Dedicated sections for editorial, fashion films and makeup",
                "Simple navigation and contact section"
            ]
        ]

    };


    /* =====================================================
       11. PORTFOLIO PROJECT POPUP
       Opens project information when a project is clicked.
    ===================================================== */

    document.querySelectorAll("[data-work]").forEach(function (button) {

        button.addEventListener("click", function () {

            const project = W[button.getAttribute("data-work")];

            $("dt").textContent = project[0];

            $("db").innerHTML =
                "<p>" + project[1] + "</p>" +
                "<h4>Project highlights</h4>" +
                li(project[2]);

            $("dc").textContent = "Discuss a similar project";

            dl.showModal();

        });

    });


    /* =====================================================
       12. SERVICE DETAILS POPUP
       Opens detailed information about a selected service.
    ===================================================== */

    document.querySelectorAll(".more").forEach(function (button) {

        button.addEventListener("click", function () {

            const service = D[button.getAttribute("data-k")];

            $("dt").textContent = service[0];

            $("db").innerHTML =
                "<p>" + service[1] + "</p>" +

                "<h4>What you get</h4>" +
                li(service[2]) +

                "<h4>What we’ll ask from you</h4>" +
                "<p>" + service[3] + "</p>";

            $("dc").textContent = "Get a quote";

            dl.showModal();

        });

    });


    // Close service and project popup
    $("dx").onclick = function () {
        dl.close();
    };


    // Close popup when clicking outside it
    dl.addEventListener("click", function (event) {

        if (event.target === dl) {
            dl.close();
        }

    });


    /* =====================================================
       13. ENQUIRY FORM
       Handles the contact form and user information.
    ===================================================== */

    const SVC = $("svc");


    // Select a service in the enquiry form
    function setSvc(value) {

        if (!value) return;

        for (let i = 0; i < SVC.options.length; i++) {

            if (SVC.options[i].value === value) {

                SVC.selectedIndex = i;
                return;

            }

        }

    }


    // Display form status messages
    function setStatus(kind, html) {

        const status = $("status");

        status.className = "status " + kind;
        status.innerHTML = html;
        status.hidden = false;

    }


    // Clear previous errors and messages
    function clearStatus() {

        const status = $("status");

        status.hidden = true;
        status.innerHTML = "";
        status.className = "status";

        form.querySelectorAll(".bad").forEach(function (element) {
            element.classList.remove("bad");
        });

        form.querySelectorAll(".fe").forEach(function (element) {
            element.textContent = "";
        });

    }


    // Display validation errors
    function showErrors(errors) {

        Object.keys(errors).forEach(function (key) {

            const element = form.elements[key];

            const errorMessage = form.querySelector(
                '.fe[data-for="' + key + '"]'
            );

            if (element) {
                element.classList.add("bad");
            }

            if (errorMessage) {
                errorMessage.textContent = errors[key];
            }

        });

    }


    // Read all form values
    function read() {

        const value = function (name) {
            return (form.elements[name].value || "").trim();
        };

        return {

            name: value("name"),
            business: value("business"),
            email: value("email"),
            phone: value("phone"),
            service: value("service"),
            budget: value("budget"),
            details: value("details")

        };

    }


    /* =====================================================
       14. FORM VALIDATION
       Checks whether the entered information is valid.
    ===================================================== */

    function validate(value) {

        const errors = {};

        if (value.name.length < 2) {
            errors.name = "Please enter your full name.";
        }

        if (value.business.length < 2) {
            errors.business = "Please enter your business name.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.email)) {
            errors.email = "Please enter a valid email address.";
        }

        const digits = value.phone.replace(/\D/g, "");

        if (
            !/^[0-9+()\-\s]+$/.test(value.phone) ||
            digits.length < 8 ||
            digits.length > 15
        ) {
            errors.phone = "Please enter a valid phone number.";
        }

        if (!value.service) {
            errors.service = "Please choose a service.";
        }

        if (value.details.length < 10) {
            errors.details = "Please share a few details (at least 10 characters).";
        }

        return errors;

    }


    /* =====================================================
       15. CREATE EMAIL MESSAGE
       Prepares the enquiry details for an email.
    ===================================================== */

    function summary(value) {

        return (
            "New enquiry for Adfluence Marketing\n\n" +

            "Name: " + value.name + "\n" +
            "Business: " + value.business + "\n" +
            "Email: " + value.email + "\n" +
            "Phone: " + value.phone + "\n" +
            "Service: " + value.service +

            (value.budget ? "\nBudget: " + value.budget : "") +

            "\n\nProject details:\n" +
            value.details
        );

    }


    // Creates the email link
    function mailto(value) {

        return (
            "mailto:" + CFG.EMAIL +
            "?subject=" +
            encodeURIComponent("New enquiry: " + value.service + " - " + value.name) +

            "&body=" +
            encodeURIComponent(summary(value))
        );

    }


    // Creates a Gmail compose link for a direct delivery fallback.
    function gmailCompose(value) {

        return (
            "https://mail.google.com/mail/?view=cm&fs=1&to=" +
            encodeURIComponent(CFG.EMAIL) +
            "&su=" +
            encodeURIComponent("New enquiry: " + value.service + " - " + value.name) +
            "&body=" +
            encodeURIComponent(summary(value))
        );

    }


    // Opens the email link
    function go(url) {

        const link = document.createElement("a");

        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";

        document.body.appendChild(link);

        link.click();
        link.remove();

    }


    /* =====================================================
       16. FORM BUTTON LOADING STATE
    ===================================================== */

    function loading(isLoading) {

        const button = $("sendbtn");

        button.disabled = isLoading;

        button.setAttribute(
            "aria-busy",
            isLoading ? "true" : "false"
        );

        button.innerHTML = isLoading
            ? '<span class="spin"></span>Sending…'
            : "Send enquiry";

    }


    // Display an error if the enquiry cannot be sent
    function failure(value) {

        setStatus(
            "err",
            "The online email service is temporarily unavailable. " +
            'Open <a href="' + gmailCompose(value) +
            '" target="_blank" rel="noopener">Gmail compose</a> to review and send the filled enquiry to ' +
            CFG.EMAIL + "."
        );

    }


    /* =====================================================
       17. SEND FORM DATA TO SERVER
       Used when MODE is set to "api".
    ===================================================== */

    function send(value) {

        loading(true);

        const controller =
            ("AbortController" in window)
                ? new AbortController()
                : null;

        const timeout = setTimeout(function () {

            if (controller) {
                controller.abort();
            }

        }, 15000);


        fetch(CFG.API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify({

                name: value.name,
                business: value.business,
                email: value.email,
                phone: value.phone,
                service: value.service,
                budget: value.budget,
                details: value.details,

                company_site: form.elements.company_site.value,

                elapsed: Date.now() - openedAt,
                _subject: "New enquiry: " + value.service + " - " + value.name,
                _template: "table",
                _captcha: "false",
                _replyto: value.email

            }),

            signal: controller ? controller.signal : undefined

        })

        .then(function (response) {

            return response.json()
                .catch(function () {
                    return {};
                })

                .then(function (data) {

                    return {
                        status: response.status,
                        body: data
                    };

                });

        })

        .then(function (result) {

            clearTimeout(timeout);
            loading(false);


            // Successful enquiry
            if (
                result.status === 200 &&
                (
                    result.body.success === "true" ||
                    result.body.success === true ||
                    result.body.ok
                )
            ) {

                form.reset();
                setSvc("");

                setStatus(
                    "ok",
                    "Thank you! Your enquiry has been sent. We’ll get back to you on your email or phone soon."
                );

                return;
            }


            // Form validation errors from server
            if (result.status === 400 && result.body.errors) {

                showErrors(result.body.errors);

                setStatus(
                    "err",
                    "Please check the highlighted fields and try again."
                );

                return;
            }


            // Spam protection
            if (
                result.status === 400 &&
                result.body.error === "too_fast"
            ) {

                setStatus(
                    "err",
                    "Please review your details and press Send again."
                );

                return;
            }


            // Too many requests
            if (result.status === 429) {

                setStatus(
                    "err",
                    "Too many attempts. Please wait a few minutes and try again."
                );

                return;
            }


            failure(value);

        })

        .catch(function () {

            clearTimeout(timeout);
            loading(false);

            failure(value);

        });

    }


    /* =====================================================
       18. FORM SUBMIT EVENT
       Runs when the user clicks Send enquiry.
    ===================================================== */

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        clearStatus();

        const value = read();
        const errors = validate(value);


        // Stop if there are validation errors
        if (Object.keys(errors).length) {

            showErrors(errors);

            setStatus(
                "err",
                "Please fix the highlighted fields and try again."
            );

            const firstError = form.querySelector(".bad");

            if (firstError) {
                firstError.focus();
            }

            return;

        }


        // Send data through API
        if (CFG.MODE === "api") {

            send(value);
            return;

        }

        // Open Gmail compose directly
        if (CFG.MODE === "gmail") {

            go(gmailCompose(value));

            form.reset();
            setSvc("");

            setStatus(
                "ok",
                'Gmail compose has opened with all enquiry details filled in. Press Send in Gmail to deliver it to ' +
                CFG.EMAIL + "."
            );

            return;

        }


        // Open the user's email application
        go(mailto(value));

        form.reset();
        setSvc("");

        setStatus(
            "ok",
            "Your email app should open with all your details filled in. Press Send there to finish."
        );

    });


    /* =====================================================
       19. OPEN ENQUIRY FORM
    ===================================================== */

    function openForm(event, service) {

        if (event) {
            event.preventDefault();
        }

        if (dl.open) {
            dl.close();
        }

        clearStatus();

        setSvc(service);

        openedAt = Date.now();

        if (!fd.open) {
            fd.showModal();
        }

    }


    // Open form using contact links
    document.querySelectorAll(
        'a[href="#contact"], [data-open="form"]'
    ).forEach(function (element) {

        element.addEventListener("click", function (event) {

            openForm(event);

        });

    });


    // Open form with a selected service
    document.querySelectorAll("[data-svc]").forEach(function (button) {

        button.addEventListener("click", function (event) {

            openForm(
                event,
                button.getAttribute("data-svc")
            );

        });

    });


    // Open enquiry form from service popup
    $("dc").addEventListener("click", function (event) {

        const title = $("dt").textContent;

        openForm(event, title);

    });


    // Close enquiry form
    $("fx").onclick = function () {

        fd.close();

    };


    // Close enquiry form when clicking outside
    fd.addEventListener("click", function (event) {

        if (event.target === fd) {
            fd.close();
        }

    });


    /* =====================================================
       20. PRIVACY POLICY AND TERMS POPUPS
    ===================================================== */

    document.querySelectorAll("[data-legal]").forEach(function (button) {

        button.addEventListener("click", function () {

            const dialogId = button.getAttribute("data-legal");

            $(dialogId).showModal();

        });

    });


    // Close legal popups
    document.querySelectorAll(".legal").forEach(function (dialog) {

        dialog.addEventListener("click", function (event) {

            if (event.target === dialog) {
                dialog.close();
            }

        });


        dialog.querySelector("[data-close]").addEventListener(
            "click",
            function () {

                dialog.close();

            }
        );

    });


    /* =====================================================
       21. SCROLL REVEAL ANIMATIONS
       Elements appear when they enter the screen.
    ===================================================== */

    const animatedElements = document.querySelectorAll(".reveal, .pop");


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("in");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15
            }

        );


        animatedElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        animatedElements.forEach(function (element) {

            element.classList.add("in");

        });

    }


    /* =====================================================
       22. GLASS EFFECT MOUSE MOVEMENT
       Updates the position of the glass card effect.
    ===================================================== */

    document.querySelectorAll(".glass").forEach(function (element) {

        element.addEventListener("pointermove", function (event) {

            const rect = element.getBoundingClientRect();

            element.style.setProperty(
                "--x",
                (event.clientX - rect.left) + "px"
            );

            element.style.setProperty(
                "--y",
                (event.clientY - rect.top) + "px"
            );

        });

    });


    /* =====================================================
       23. SCROLL PROGRESS BAR
       Updates the progress bar as the user scrolls.
    ===================================================== */

    const bar = $("bar");

    window.addEventListener("scroll", function () {

        const page = document.documentElement;

        const scrollPercentage =
            page.scrollTop /
            (page.scrollHeight - page.clientHeight) * 100;

        bar.style.width = scrollPercentage + "%";

    }, {
        passive: true
    });


})();



/* =========================================
   CINEMATIC GATE OPENING FUNCTION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const gate = document.getElementById("gateScreen");
    const enterButton = document.getElementById("enterWebsite");

    if (!gate || !enterButton) {
        return;
    }

    // Prevent scrolling while the gate is visible
    document.body.style.overflow = "hidden";

    // Open the gate when ENTER is clicked
    enterButton.addEventListener("click", function () {

        gate.classList.add("gate-open");

        // Wait for the doors to open
        setTimeout(function () {

            gate.classList.add("gate-finished");

            // Allow scrolling on the homepage
            document.body.style.overflow = "";

            // Remove the entrance from the page
            setTimeout(function () {
                gate.remove();
            }, 700);

        }, 1800);

    });

});

/* =====================================
   YSL LIBRE GALLERY OPEN / CLOSE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const openButton = document.getElementById("openYslGallery");
    const closeButton = document.getElementById("closeYslGallery");
    const gallery = document.getElementById("yslGalleryDialog");
    const lightbox = document.getElementById("yslImageLightbox");
    const lightboxImage = document.getElementById("yslLightboxImage");
    const closeLightboxButton = document.getElementById("closeYslLightbox");

    if (!openButton || !closeButton || !gallery || !lightbox || !lightboxImage || !closeLightboxButton) {
        return;
    }

    openButton.addEventListener("click", function () {
        gallery.showModal();
    });

    closeButton.addEventListener("click", function () {
        gallery.close();
    });

    gallery.addEventListener("click", function (event) {
        if (event.target === gallery) {
            gallery.close();
        }
    });

    function openImageLightbox(image) {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
    }

    gallery.querySelectorAll(".ysl-gallery-images img").forEach(function (image) {
        image.classList.add("ysl-gallery-trigger");
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", "Expand " + image.alt);

        image.addEventListener("click", function () {
            openImageLightbox(image);
        });

        image.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openImageLightbox(image);
            }
        });
    });

    closeLightboxButton.addEventListener("click", function () {
        lightbox.close();
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

});
