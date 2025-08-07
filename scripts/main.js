    
        let guestName = '';

         function handleSubmit(event) {
            event.preventDefault(); // Ngăn trang reload
            showInvitation();
        }
        
        function showInvitation() {
            const nameInput = document.getElementById('guestName');
            guestName = nameInput.value.trim();
            
            if (!guestName) {
                alert('Vui lòng nhập tên của bạn!');
                return;
            }

            document.getElementById('namePopup').style.display = 'none';
            document.getElementById('invitationCard').classList.remove('hidden');
            document.getElementById('invitationCard').classList.add('fade-in');
            
            document.getElementById('personalGreeting').innerHTML = 
                `Kính gửi <strong style="color: #ff9900;">${guestName} </strong> thân mến! 💖`;
        }

        function createFireworks() {
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd700', '#ff8a80'];
            
            for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                    const firework = document.createElement('div');
                    firework.className = 'firework';
                    firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    firework.style.left = Math.random() * window.innerWidth + 'px';
                    firework.style.top = Math.random() * window.innerHeight + 'px';
                    document.body.appendChild(firework);
                    
                    setTimeout(() => {
                        firework.remove();
                    }, 1500);
                }, i * 100);
            }
        }

        function createConfetti() {
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd700', '#ff8a80', '#98d8c8'];
            
            for (let i = 0; i < 50; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';
                    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    confetti.style.left = Math.random() * window.innerWidth + 'px';
                    confetti.style.animationDelay = Math.random() * 3 + 's';
                    document.body.appendChild(confetti);
                    
                    setTimeout(() => {
                        confetti.remove();
                    }, 3000);
                }, i * 50);
            }
        }

        function createSadRain() {
            for (let i = 0; i < 30; i++) {
                setTimeout(() => {
                    const rain = document.createElement('div');
                    rain.className = 'sad-rain';
                    rain.style.left = Math.random() * window.innerWidth + 'px';
                    rain.style.animationDelay = Math.random() * 2 + 's';
                    document.body.appendChild(rain);
                    
                    setTimeout(() => {
                        rain.remove();
                    }, 2000);
                }, i * 100);
            }
        }

        function respondYes() {
            document.getElementById('questionSection').style.display = 'none';
            document.getElementById('responseArea').classList.remove('hidden');
            
            // Change profile image
            document.getElementById('profileImage').innerHTML = `<img
                  src="/src/image/image1.jpg"
                  alt="Tui buồn lắm đó nha"
                  class="w-full h-full object-cover object-[30%] rounded-full scale-125 filter brightness-110 contrast-105 saturate-125"
                />`;
            document.getElementById('profileImage').className = 'w-full h-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-4xl font-bold';
            
            // Show success message
            document.getElementById('responseMessage').innerHTML = `
                <div class="bg-green-100 border-l-4 border-green-500 text-green-700">
                    <p class="font-semibold">Tớ biết là người anh em sẽ không làm tớ thất vọng mà! Mãi keo. 🤝</p>
                    <p class="mt-2">Hẹn gặp cậu vào buổi lễ! 🎓✨</p>
                </div>
            `;
            
            // Change meme image
            document.getElementById('memeImage').innerHTML = `<img
                  src="/src/image/memecuoi.jpg"
                  alt="Suy nghĩ lại đi mờ 🥺"
                  class="w-full h-full object-cover object-[10%] rounded-full scale-125 filter brightness-110 contrast-105 saturate-125"
                />`;
            
            // Create celebration effects
            createFireworks();
            createConfetti();
        }

        function respondUnsure() {
            document.getElementById('questionSection').style.display = 'none';
            document.getElementById('responseArea').classList.remove('hidden');
            
            // Change profile image
            document.getElementById('profileImage').innerHTML = `<img
                  src="/src/image/memelaunuocmat.jpg"
                  alt="Tui buồn lắm đó nha"
                  class="w-full h-full object-cover object-[10%] rounded-full scale-125 filter brightness-110 contrast-105 saturate-125"
                />`;
            document.getElementById('profileImage').className = 'w-full h-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white text-4xl font-bold';
            
            // Show unsure message
            document.getElementById('responseMessage').innerHTML = `
                <div class="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700">
                    <p class="font-semibold">Huhu cậu hãy suy nghĩ thêm đi! 🥺</p>
                    <p class="mt-2">Tớ thực sự muốn cậu có mặt trong ngày đặc biệt này...</p>
                </div>
            `;
            
            // Change meme image
            document.getElementById('memeImage').innerHTML = `<img
                  src="/src/image/memengamchan.jpg"
                  alt="Suy nghĩ lại đi mờ 🥺"
                  class="w-full h-full object-cover object-[10%] rounded-full scale-125 filter brightness-110 contrast-105 saturate-125"
                />`;
            
            // Show secondary buttons
            document.getElementById('secondaryButtons').classList.remove('hidden');
        }

        function respondReconsider() {
            // Same as respondYes
            document.getElementById('secondaryButtons').style.display = 'none';
            
            // Change profile image
            document.getElementById('profileImage').innerHTML = `<img
                  src="/src/image/memenhatban.jpg"
                  alt="Thôi thôi đừng cản"
                  class="w-full h-full object-cover object-center scale-100 rounded-full  filter brightness-110 contrast-105 saturate-125"
                />`;
            document.getElementById('profileImage').className = 'w-full h-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-4xl font-bold';
            
            // Show success message
            document.getElementById('responseMessage').innerHTML = `
                <div class="bg-green-100 border-l-4 border-green-500 text-green-700">
                    <p class="font-semibold">Tớ biết là người anh em sẽ không làm tớ thất vọng mà! Mãi keo. 🤝</p>
                    <p class="mt-2">Hẹn gặp cậu vào buổi lễ! 🎓✨</p>
                </div>
            `;
            
            // Change meme image
            document.getElementById('memeImage').innerHTML = `<img
                  src="/src/image/memelike.jpg"
                  alt="Tui buồn lắm đó nha"
                  class="w-full h-full object-cover object-[10%] rounded-full scale-125 filter brightness-110 contrast-105 saturate-125"
                />`;
            
            // Create celebration effects
            createFireworks();
            createConfetti();
        }

        function respondNo() {
            document.getElementById('secondaryButtons').style.display = 'none';
            
            // Change profile image
            document.getElementById('profileImage').innerHTML = `<img
                  src="/src/image/cheemskhoc.jpg"
                  alt="Thôi thôi đừng cản"
                  class="w-full h-full object-cover object-center scale-100 rounded-full  filter brightness-110 contrast-105 saturate-125"
                />`;
            document.getElementById('profileImage').className = 'w-full h-full bg-gradient-to-br from-gray-400 to-blue-400 flex items-center justify-center text-white text-4xl font-bold';
            
            // Show sad message
            document.getElementById('responseMessage').innerHTML = `
                <div class="bg-blue-100 border-l-4 border-blue-500 text-blue-700">
                    <p class="font-semibold">Không sao, chúng ta còn nhiều dịp gặp mà!</p>
                    <p class="mt-2">(Nói thế chứ dỗi nha)💙</p>
                </div>
            `;
            
            //<p class="mt-2">Tớ hiểu mà, cảm ơn cậu đã thành thật với tớ! 💙</p>
            // Change meme image
            document.getElementById('memeImage').innerHTML = `<img
                  src="/src/image/memeuongruou.jpg"
                  alt="Tui buồn lắm đó nha"
                  class="w-full h-full object-cover object-[10%] rounded-full scale-125 filter brightness-110 contrast-105 saturate-125"
                />`;
            
            // Create sad rain effect
            createSadRain();
        }
(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'96751e7485988526',t:'MTc1Mzg4MTI2NS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})()