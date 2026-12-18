document.addEventListener('DOMContentLoaded', () => {
    // Tracks Data with Rich Content (descriptions and images)
    const tracks = [
        /*
        { id: "00", title: "ナウル収容センター", description: "オーストラリアの難民処理施設として機能していた場所。島の経済を支える一方で、人権問題としても議論されてきた複雑な歴史を持つ。", image: "assets/real_usage.jpg", transcription: "ナウル 収容 センター。あの場所の話か。この施設はオーストラリアが難民を本国で受け入れず、代わりにこの島で預かっとったんじゃ。島のものはその仕事で外貨を得て国の経済を支えとっとけど、鉄の中で過ごした人らの苦しみも確かにあった。どう見るかは人それぞれじゃが、これがナウルが歩いてきた現実じゃ。" },
        */
        { id: "01", title: "コマンドリッジ", description: "ナウル最高峰の丘(海抜70m)。第二次世界大戦中は日本軍の監視所として使われ、今も砲台跡が残る。島全体を見渡せる絶景スポットで、夕暮れ時の眺めは格別。", image: "assets/Nauru2021OSM.jpg", transcription: "コマンド リッジ。あそこはナウルで一番高い丘じゃ。言うても海抜70メートルほどじゃがの。戦時中には日本軍の見張りどころがあって今でも古い砲台の跡が残っとる。風が強くて島全体が見渡せる系、夕暮れ時に登るとまるで世界のてっぺんにおるような気分になるわい。" },
        { id: "02", title: "ブアタラグーン", description: "島の中央に位置する淡水の池。緑豊かな木々に囲まれ、海とは異なる静寂が広がる。ナウルで唯一の淡水源として、古くから神聖な場所とされてきた。", image: "assets/Nauru2021OSM.jpg", transcription: "ブアタ ラグーン。島の真ん中にぽっかり開いた、緑に囲まれた池じゃな。海とは違う静けさがある。周りの木々が風に揺れて鳥の声が響くんじゃ。昔は子供らがここで泳ぎもしたが、今は神聖な場所として静かに見守られとる。ナウルで唯一、淡水が沸く貴重なところじゃ。" },
        { id: "03", title: "ヤレン", description: "ナウルの事実上の首都。国会議事堂、学校、空港など主要施設が集まる行政の中心地。小さな集落ながら、国全体を支える温かみのあるコミュニティ。", image: "assets/Nauru2021OSM.jpg", transcription: "ヤレン。ヤレンはナウルの心臓部みたいなもんじゃ。国会も学校も空港もみんなここに集まっとる。町というより集落が一つの国を支えとる感じじゃな。夕方になると人々が道端で世間話しながら歩いとる。小さいけどぬくもりのある土地じゃ。" },
        { id: "04", title: "魚市場", description: "早朝から漁師たちが新鮮な魚を並べる活気ある場所。マグロやトビウオなど、太平洋の恵みが集まる。塩の香りと焼き魚の煙が漂う、島の生活の中心。", image: "assets/Nauru2021OSM.jpg", transcription: "魚市場、愛用フィッシュハーバー。愛用の港の辺りじゃな。朝早う行くと漁師たちが取れた魚を並べとれ、マグロもいればトビウオもあれ。塩の臭いと焼き魚の煙が混じり合って、のう、腹がなるわい。昔はカヌーでとったが今はモーター付きの船も増えた。けれど海の男の気風は変わらんよ。" },
        { id: "05", title: "アニバレ湾", description: "ナウル随一の美しいビーチ。白い砂浜と青い海、そして独特の珊瑚岩が織りなす絶景。朝日が海を金色に染める光景は必見だが、潮流が強いため注意が必要。", image: "assets/Nauru2021OSM.jpg", transcription: "アニバレ湾。ナウルで一番美しい浜といえばここじゃ。白い砂に青い波が寄せて、朝日が昇ると海が金色に光る。泳ぐにも釣るにもええ場所じゃが、潮が強い系、油断は禁物じゃ。昔から若いもんの合挽きの場所でもあってな、わしも若い頃は……まあその話はまた今度じゃ。" },
        { id: "06", title: "ナウル国際空港", description: "島の南端に位置する唯一の空港。1本の滑走路が島と世界を繋ぐ。飛行機の離着陸時には島中が注目し、遠い国々との繋がりを実感できる場所。", image: "assets/Nauru2021OSM.jpg", transcription: "ナウル国際空港。島の南の端にある1本の滑走路、それが空の玄関口じゃ。飛行機は日に何便もこんが、離着陸のたびにみんな空を見上げる。島中がざわつくんじゃ。熱い風と一緒に遠くの国の匂いが運ばれてくる気がするのを。ナウルの小ささを感じると同時に、世界とつながっとる実感が湧く場所じゃ。" },
        { id: "07", title: "旧日本軍トーチカ", description: "海岸沿いに点在する第二次世界大戦時の日本軍コンクリート製防御施設。草に覆われ、弾痕も残る戦争の記憶。子供たちの遊び場となる一方、歴史を静かに語り続ける。", image: "assets/Nauru2021OSM.jpg", transcription: "日本軍トーチカ。海辺のあちこちに丸いコンクリートの塊が転がっとる。それが旧日本軍のトーチカじゃ。扉もなく草に覆われとるが、近づくとひんやりとした空気が出てくる。中には弾痕も残っとる。戦争の遺物というより沈黙の記憶みたいなもんじゃ。ナウルの子供らはあれを秘密基地ごっこに使うが、わしら年寄りにはちと胸が痛い場所じゃよ。" },
        { id: "08", title: "アニバレ洞窟", description: "アニバレ湾の裏手にある石灰岩の自然洞窟。戦時中は避難所としても使われた。壁面には波の痕跡のような不思議な模様が残り、海と歴史が交錯する神秘的な空間。", image: "assets/Nauru2021OSM.jpg", transcription: "アニバレ洞窟。アニバレ湾の裏手にひっそり開いた洞窟じゃ。石灰岩が削れてできた自然の洞窟で、戦時中は避難所にも使われたらしい。中は狭くてランプを持たんと何も見えん。壁の模様が不思議でな、まるで波の跡みたいなんじゃ。海と歴史が混じり合うような神秘の場所。" },
        { id: "09", title: "ナウル港湾局", description: "かつてリン鉱石を輸出し、今も物資を受け入れる島の海の玄関口。港湾労働者たちの誇りと共に、ナウルが海と共に生きてきた歴史を感じられる場所。", image: "assets/Nauru2021OSM.jpg", transcription: "ナウル港湾局。ここは島の玄関口みたいなもんじゃ。リン鉱石を積み出した桟橋も、物資を受け取る港も全部この局が仕切っとる。昔は港が命綱じゃったからのう、ここの労働者たちは皆誇り高かった。今は静かじゃが、波止場に立てばナウルは海で生きておるとよう分かるわい。" },
        { id: "10", title: "NRC (リハビリテーション)", description: "リン鉱石採掘で荒廃した土地を再生する国家プロジェクトの拠点。島の8割が岩だらけとなった大地に、少しずつ土を戻し木を植える。ナウルの未来を支える希望の場所。", image: "assets/Nauru2021OSM.jpg", transcription: "ナウル・リハビリテーション・コーポレーション。ここは掘りすぎて荒れ果てたナウルの土地をもう一度蘇らせようとしとる国の組織じゃ。島の8割が岩だらけになってしもうてなあ、あれじゃ畑も家も建てられん。それを少しずつ砕いて土を戻して木を植えて、島を元の姿に戻そうとしとるんじゃよ。時間はかかるがのう、ナウルの未来を支える大事な仕事なんじゃ。" },
        { id: "11", title: "ビーチ・スウィングス", description: "北西バイティ浜辺にある小さなブランコ。夕暮れ時に座ると、波音と風が心地よく響く。SNS映えスポットとしても人気だが、基本は静かでのんびりした癒しの場所。", image: "assets/Nauru2021OSM.jpg", transcription: "ビーチ・スウィングス。ナウルの北西、バイティという浜辺にある小さなブランコのことじゃ。夕暮れ時に座ってみると波の音と風が気持ちよくてのう。たまーに「インスタ映え」じゃゆうて観光客も来るみたいじゃがの。基本は静かで人の少ないのんびりした場所じゃ。" },
        { id: "12", title: "基礎情報 01", description: "太平洋に浮かぶ世界で3番目に小さな島国。面積21km²、大阪環状線とほぼ同じ大きさ。正式な首都はなく、ヤレン地区が行政の中心。日本からはグアムやオーストラリア経由でアクセス可能。", image: "assets/Nauru2021OSM.jpg", transcription: "ナウル共和国。太平洋のど真ん中に浮かぶ小さな島国じゃ。面積はわずか21平方キロメートルほどで、世界で3番目に小さい国じゃ。大阪環状線と大体一緒くらいじゃな。首都はやれん地区にあるとされとるが、正式な首都は存在せん。日本からは直行便はないんじゃが、グアムやオーストラリア経由で行ける。観光地というよりは「行くこと自体が目的」になる国と言っていいじゃろう。" },
        { id: "13", title: "基礎情報 02 (繁栄)", description: "1970年代、リン鉱石輸出により「南の海の奇跡」と呼ばれる繁栄を享受。医療・教育無償化、高い生活水準を実現し、海外資産で未来都市建設も計画された夢の時代。", image: "assets/Nauru2021OSM.jpg", transcription: "1970年代のナウルは、それこそ「南の海の奇跡」と呼ばれたもんじゃ。この小さな島の地下にはリン鉱石という白い金が眠っとってな。それを世界中に輸出して国は一気に富を得た。国民には医療も教育も無償、車も家電も行き渡り、海外旅行や留学だって当たり前になった。ナウル人が所有する海外資産で未来都市を作ろうとした計画もあったくらいじゃ。誰もがもう貧しさとは無縁だと信じとった、そんな夢のような時代じゃったの。" },
        { id: "14", title: "基礎情報 03 (代償)", description: "80年代、リン鉱石枯渇により島の8割が荒廃。経済は急速に悪化し、輸入依存による健康問題も発生。難民処理センター受け入れで経済を支える、繁栄の代償を背負う時代へ。", image: "assets/Nauru2021OSM.jpg", transcription: "ところがの、リン鉱石は掘ればなくなる。80年代に入る頃には島の中央はほとんど削り尽くされ、荒れた岩と灰色の丘が広がるだけになってしもうた。資源が尽きると当然国の収入も激減。輸入に頼るようになった結果、肥満率の問題なども出てきた。さらに財政を立て直すため、難民の処理センターを受け入れ、その委託費で国の経済を支えてきたんじゃ。「金の代わりに人の重荷を背負うようになった」、それが豊かさの後に訪れた静かな代償じゃった。" },
        { id: "15", title: "基礎情報 04 (未来)", description: "現在のナウルは再生への道を歩む。太陽光発電、漁業、観光育成など新たな挑戦が始まり、海外で学んだ若者が帰国し国づくりに参加。課題は多いが、誇りを持って立ち上がる気配が感じられる。", image: "assets/real_usage.jpg", transcription: "今のナウルは嵐の後に残った小舟のようなもんじゃ。再生の道は険しい。じゃが海岸沿いでは新しい建物が立ち始め、太陽光発電や漁業、観光の目を育てようとしとる。若い者の中には海外で学んでから戻ってくるものもある。「もう一度自分たちの手で国を作るんじゃ」との。課題は山積みじゃが、ナウル人の誇りはまだ消えとらん。あの真っ青な海を見ておると、この島がまだ立ち上がる気配を確かに感じるんじゃ。" }
    ];

    let currentTrackIndex = -1;
    const audio = new Audio();

    // UI Elements
    const playlistElement = document.getElementById('playlist');
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const currentTitle = document.getElementById('current-title');
    const currentStatus = document.getElementById('current-status');
    const progressBar = document.getElementById('progress-bar');

    const transcriptionContainer = document.getElementById('transcription-container');
    const transcriptionText = document.getElementById('transcription-text');
    const mapMarkers = document.querySelectorAll('.map-marker');

    // New elements for location detail panel
    const locationPhoto = document.getElementById('location-photo');
    const locationTitle = document.getElementById('location-title');
    const locationDescription = document.getElementById('location-description');

    // Generate Playlist
    tracks.forEach((track, index) => {
        const item = document.createElement('div');
        item.classList.add('playlist-item');
        item.innerHTML = `<strong>${track.id}</strong>: ${track.title}`;
        item.addEventListener('click', () => loadTrack(index));
        playlistElement.appendChild(item);
    });

    // Map Marker Interaction
    mapMarkers.forEach(marker => {
        marker.addEventListener('click', () => {
            const id = marker.getAttribute('data-id');
            const index = tracks.findIndex(t => t.id === id);

            // Visual feedback on marker
            document.querySelectorAll('.map-marker').forEach(m => m.style.zIndex = "10");
            marker.style.zIndex = "20";

            if (index !== -1) loadTrack(index);
        });
    });

    function loadTrack(index) {
        if (index < 0 || index >= tracks.length) return;

        currentTrackIndex = index;
        const track = tracks[currentTrackIndex];

        // Ensure relative path is correct "audio/" if web is standard "web/"
        // Adjust this if your server structure is different
        // Trying direct relative path assuming simple serving
        const pathPrefix = "audio/";
        const fileName = track.id.startsWith("0") && track.id.length === 2 && parseInt(track.id) < 10 ? `0${parseInt(track.id)}` : track.id; // Handle 00-09 normalization if needed, but ID matches file prefix roughly.
        // Actually files are "00_xxx.mp3". Need to match file names.
        // Let's rely on simple ID match if possible or use the file list logic.
        // Given file list: "00_ナウル収容センター.wav" -> Browser might not play wav well or paths differ.
        // The original script used `audio/${track.id}.mp3`. Assuming these files exist as MP3s now per user context history?
        // Wait, file list showed .wav files mostly. 
        // Using "00.mp3" based on previous context "fileタイトル集.txt" had IDs but directory listing showed .wavs and some .mp3s.
        // Let's try the numeric mp3s first as they are safer for web.
        // Directory `NR_mp3` had `00.mp3` through `25.mp3`. So `audio/${track.id}.mp3` is correct.

        audio.src = `audio/${track.id}.mp3`;

        currentTitle.textContent = track.title;
        currentStatus.textContent = "LOADING...";

        // Update Location Detail Panel
        if (locationPhoto && track.image) {
            locationPhoto.src = track.image;
            locationPhoto.alt = track.title;
        }
        if (locationTitle) {
            locationTitle.textContent = track.title;
        }
        if (locationDescription && track.description) {
            locationDescription.textContent = track.description;
        }

        // Show Transcription
        if (transcriptionContainer) {
            transcriptionContainer.style.display = "block";
            transcriptionText.textContent = track.transcription;
            // Removed scrollIntoView to keep focus on map
        }

        // Update active state in playlist
        document.querySelectorAll('.playlist-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Update active state in map markers
        mapMarkers.forEach(marker => {
            const isActive = marker.getAttribute('data-id') === track.id;
            marker.classList.toggle('active', isActive);
            // Z-index handling
            marker.style.zIndex = isActive ? "100" : "10";
        });

        playTrack();
    }

    function playTrack() {
        audio.play().catch(e => {
            console.log("Autoplay might be blocked or file missing", e);
            currentStatus.textContent = "READY TO PLAY";
        });
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        currentStatus.textContent = "PLAYING >>";
    }

    function pauseTrack() {
        audio.pause();
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        currentStatus.textContent = "PAUSED ||";
    }

    playBtn.addEventListener('click', () => {
        if (currentTrackIndex === -1) {
            loadTrack(0);
        } else if (audio.paused) {
            playTrack();
        } else {
            pauseTrack();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentTrackIndex > 0) loadTrack(currentTrackIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        if (currentTrackIndex < tracks.length - 1) loadTrack(currentTrackIndex + 1);
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = `${progress}%`;
        }
    });

    audio.addEventListener('ended', () => {
        // Stop playback when finished (User requested no auto-advance)
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        currentStatus.textContent = "FINISHED";
        // The original code does not use a progressInterval for progress bar updates.
        // The progress bar is updated via audio.addEventListener('timeupdate').
        // So, clearing progressInterval is not applicable here.
        progressBar.style.width = "100%";
    });

    // Handle audio loading errors
    audio.addEventListener('error', () => {
        currentStatus.textContent = "ERR: NO AUDIO";
        console.error("Audio error", audio.src);
    });
});
