document.addEventListener('DOMContentLoaded', () => {
    // Kinukuha lahat ng elements na may class na '.reveal'
    const revealElements = document.querySelectorAll('.reveal');

    // Options para sa Intersection Observer
    const observerOptions = {
        // root: null (Viewport ang gagamitin na reference)
        root: null,
        // threshold: 0.1 (Mag-trigger kapag 10% ng element ay nakikita na)
        threshold: 0.1,
    };

    // Callback function kapag may element na nag-i-intersect
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 1. I-apply ang 'active' class (mag-a-animate)
                entry.target.classList.add('active');
                
                // 2. [PAGWAWASTO]: I-stop ang pag-o-observe pagkatapos ng successful reveal
                // Para hindi na mag-fade-out o mag-reset kapag umakyat muli ang user.
                observer.unobserve(entry.target);
            } 
            /* [PAGWAWASTO]: Inalis ang 'else { entry.target.classList.remove('active'); }' */
            // Kapag iniwan ang 'else' block, magre-reset ang animation tuwing umakyat ang user.
        });
    };

    // I-instantiate ang Intersection Observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // I-observe ang bawat 'reveal' element
    revealElements.forEach(element => {
        observer.observe(element);
    });
});