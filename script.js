document.addEventListener('DOMContentLoaded', function() {
            // Slide functionality
            const slides = document.querySelectorAll('.slide');
            const indicators = document.querySelectorAll('.indicator');
            const prevBtn = document.querySelector('.prev');
            const nextBtn = document.querySelector('.next');
            let currentSlide = 0;
            
            // Show specific slide
            function showSlide(index) {
                slides.forEach(slide => slide.classList.remove('active'));
                indicators.forEach(indicator => indicator.classList.remove('active'));
                
                slides[index].classList.add('active');
                indicators[index].classList.add('active');
                currentSlide = index;
            }
            
            // Next slide
            function nextSlide() {
                let nextIndex = (currentSlide + 1) % slides.length;
                showSlide(nextIndex);
            }
            
            // Previous slide
            function prevSlide() {
                let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
                showSlide(prevIndex);
            }
            
            // Event listeners for buttons
            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);
            
            // Event listeners for indicators
            indicators.forEach(indicator => {
                indicator.addEventListener('click', function() {
                    let index = parseInt(this.getAttribute('data-index'));
                    showSlide(index);
                });
            });
            
            // Draggable functionality
            const draggableElements = document.querySelectorAll('.draggable');
            
            draggableElements.forEach(element => {
                let isDragging = false;
                let offset = { x: 0, y: 0 };
                
                element.addEventListener('mousedown', function(e) {
                    isDragging = true;
                    offset.x = e.clientX - element.getBoundingClientRect().left;
                    offset.y = e.clientY - element.getBoundingClientRect().top;
                    element.classList.add('dragging');
                    element.style.zIndex = 1000;
                });
                
                document.addEventListener('mousemove', function(e) {
                    if (isDragging) {
                        const x = e.clientX - offset.x - element.parentElement.getBoundingClientRect().left;
                        const y = e.clientY - offset.y - element.parentElement.getBoundingClientRect().top;
                        
                        // Constrain to card boundaries
                        const maxX = element.parentElement.offsetWidth - element.offsetWidth;
                        const maxY = element.parentElement.offsetHeight - element.offsetHeight;
                        
                        element.style.left = Math.max(0, Math.min(maxX, x)) + 'px';
                        element.style.top = Math.max(0, Math.min(maxY, y)) + 'px';
                    }
                });
                
                document.addEventListener('mouseup', function() {
                    isDragging = false;
                    element.classList.remove('dragging');
                    element.style.zIndex = 10;
                });
                
                // Touch events for mobile
                element.addEventListener('touchstart', function(e) {
                    isDragging = true;
                    const touch = e.touches[0];
                    offset.x = touch.clientX - element.getBoundingClientRect().left;
                    offset.y = touch.clientY - element.getBoundingClientRect().top;
                    element.classList.add('dragging');
                    element.style.zIndex = 1000;
                    e.preventDefault();
                });
                
                document.addEventListener('touchmove', function(e) {
                    if (isDragging) {
                        const touch = e.touches[0];
                        const x = touch.clientX - offset.x - element.parentElement.getBoundingClientRect().left;
                        const y = touch.clientY - offset.y - element.parentElement.getBoundingClientRect().top;
                        
                        // Constrain to card boundaries
                        const maxX = element.parentElement.offsetWidth - element.offsetWidth;
                        const maxY = element.parentElement.offsetHeight - element.offsetHeight;
                        
                        element.style.left = Math.max(0, Math.min(maxX, x)) + 'px';
                        element.style.top = Math.max(0, Math.min(maxY, y)) + 'px';
                        e.preventDefault();
                    }
                });
                
                document.addEventListener('touchend', function() {
                    isDragging = false;
                    element.classList.remove('dragging');
                    element.style.zIndex = 10;
                });
            });
            
            // Auto-advance slides (optional)
            setInterval(nextSlide, 5000);
        });