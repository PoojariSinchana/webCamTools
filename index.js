const video = document.getElementById("video");
    const canvas = document.getElementById("snapshot");
    const captureBtn = document.getElementById("capture");
    const downloadImageBtn = document.getElementById("downloadImage");

    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => video.srcObject = stream);

    captureBtn.onclick = () => {
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      downloadImageBtn.disabled = false;
    };

    downloadImageBtn.onclick = () => {
      const link = document.createElement("a");
      link.download = "snapshot.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };

    // 🎤 Voice Recorder
    const startAudioBtn = document.getElementById("startAudio");
    const stopAudioBtn = document.getElementById("stopAudio");
    const downloadAudioBtn = document.getElementById("downloadAudio");
    const audioPlayer = document.getElementById("audioPlayer");

    let audioRecorder;
    let audioChunks = [];

    startAudioBtn.onclick = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioRecorder = new MediaRecorder(stream);
      audioChunks = [];

      audioRecorder.ondataavailable = e => audioChunks.push(e.data);
      audioRecorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        audioPlayer.src = url;
        downloadAudioBtn.disabled = false;
        downloadAudioBtn.onclick = () => {
          const link = document.createElement('a');
          link.href = url;
          link.download = 'audio_recording.webm';
          link.click();
        };
      };

      audioRecorder.start();
      startAudioBtn.disabled = true;
      stopAudioBtn.disabled = false;
    };

    stopAudioBtn.onclick = () => {
      audioRecorder.stop();
      startAudioBtn.disabled = false;
      stopAudioBtn.disabled = true;
    };

    // 🎥 Screen Recorder
    const startScreenBtn = document.getElementById("startScreen");
    const stopScreenBtn = document.getElementById("stopScreen");
    const downloadScreenBtn = document.getElementById("downloadScreen");
    const screenPreview = document.getElementById("screenPreview");

    let screenRecorder;
    let screenChunks = [];

    startScreenBtn.onclick = async () => {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      screenPreview.srcObject = screenStream;
      screenRecorder = new MediaRecorder(screenStream);
      screenChunks = [];

      screenRecorder.ondataavailable = e => screenChunks.push(e.data);
      screenRecorder.onstop = () => {
        const blob = new Blob(screenChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        screenPreview.src = url;
        downloadScreenBtn.disabled = false;
        downloadScreenBtn.onclick = () => {
          const a = document.createElement("a");
          a.href = url;
          a.download = "screen_recording.webm";
          a.click();
        };
      };

      screenRecorder.start();
      startScreenBtn.disabled = true;
      stopScreenBtn.disabled = false;
    };

    stopScreenBtn.onclick = () => {
      screenRecorder.stop();
      screenPreview.srcObject.getTracks().forEach(track => track.stop());
      startScreenBtn.disabled = false;
      stopScreenBtn.disabled = true;
    };