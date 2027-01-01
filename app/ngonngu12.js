/* Trạng thái ít gặp: cập nhật, cảm biến la bàn, lưu dữ liệu, thiếu giờ sinh, thông báo ngắn */
(() => { const R = NgonNgu.luat, M = (I, ...a) => a[I], vi = I => I === 0 || I === 3;
NgonNgu.them(`Dịch nốt các hộp cập nhật, la bàn, báo lỗi và thông báo ngắn|Update boxes, compass, error and short messages are now translated|更新提示、指南针、报错及简短通知均已翻译|업데이트 창, 나침반, 오류와 짧은 알림도 번역|Mises à jour, boussole, erreurs et messages courts traduits|更新画面・コンパス・エラー・短い通知も翻訳
Ghi chú|Notes|笔记|메모|Notes|メモ
dữ liệu vẫn giữ nguyên|your data is kept|数据保持不变|데이터는 그대로입니다|vos données sont conservées|データはそのままです
không phải chân dung|not a portrait|非真人肖像|초상화가 아님|pas un portrait|肖像ではありません
ngày Tam Nương, Nguyệt Kỵ, Dương Công Kỵ|Tam Nương, Nguyệt Kỵ and Dương Công Kỵ days|三娘、月忌、杨公忌日|삼낭일, 월기일, 양공기일|jours Tam Nương, Nguyệt Kỵ, Dương Công Kỵ|三娘・月忌・楊公忌の日
Danh sách đã bỏ ngày xung với tuổi và ngày sinh, trực và sao kỵ với việc này|Days that clash with your birth year or day, and officers or stars bad for this task, are left out|已排除冲生肖、冲生日及不利此事的建除与星宿之日|띠·생일과 충하거나 이 일에 꺼리는 날은 뺐습니다|Les jours contraires à votre naissance ou à cette activité sont exclus|生まれと衝突する日、この用事に凶の直や星の日は除いています
Chưa có ngày sinh nên chưa xét tuổi|No birth date yet, so age is not considered|未填生日，未考虑生肖|생년월일이 없어 띠는 반영하지 않았습니다|Sans date de naissance, l’âge n’est pas pris en compte|生年月日がないため干支は未考慮
Mỗi app chấm một kiểu nên điểm có thể khác nhau. Dùng để tham khảo|Each app scores differently. For reference only|各应用评分方式不同，仅供参考|앱마다 점수 방식이 다릅니다. 참고용입니다|Chaque application note à sa façon. À titre indicatif|採点方法はアプリごとに異なります。参考用です
Không có ngày đạt 60 điểm. Hãy nới khoảng thời gian.|No day reaches # points. Try a longer period.|没有达到#分的日子，请延长时间范围。|#점 이상인 날이 없습니다. 기간을 넓혀 보세요.|Aucun jour n’atteint # points. Élargissez la période.|#点以上の日がありません。期間を広げてください。
Không có ngày đạt 60 điểm trong khoảng này.|No day reaches # points in this period.|此期间没有达到#分的日子。|이 기간에 #점 이상인 날이 없습니다.|Aucun jour n’atteint # points sur cette période.|この期間に#点以上の日はありません。
Chênh ít, nên tìm hiểu thêm trước khi chọn|The gap is small; find out more before choosing|差距不大，选择前请多了解|차이가 작으니 더 알아보고 고르세요|L’écart est faible, renseignez-vous avant de choisir|差は小さいので、選ぶ前にもっと調べて
Cài đè lên|Install over the old app|直接覆盖安装|덮어서 설치하세요|Installez par-dessus|上書きでインストール
đừng gỡ app|do not uninstall the app|不要卸载应用|앱을 삭제하지 마세요|ne désinstallez pas l’application|アプリを削除しないでください
Hãy thử lại sau, app sẽ tự cập nhật|Try again later; the app will update itself|请稍后再试，应用会自动更新|나중에 다시 해 보세요. 앱이 스스로 업데이트합니다|Réessayez plus tard, la mise à jour se fera seule|後でもう一度お試しください。自動で更新されます
Mở trang cài đặt để xem có bản số cao hơn không. Nếu có thì tải về và cài đè|Open the install page to see if there is a higher version. If so, download it and install over|打开安装页查看是否有更高版本，有则下载并覆盖安装|설치 페이지에서 더 높은 버전이 있는지 보세요. 있으면 내려받아 덮어 설치하고|Ouvrez la page d’installation pour voir s’il existe une version supérieure. Si oui, installez-la par-dessus|インストールページで新しい版があるか確認し、あれば上書きインストール
App sẽ tự đẩy lên tài khoản khi kết nối được. Nên xuất một bản sao lưu.|The app will sync to your account when it can connect. Export a backup to be safe.|连接后会自动同步到您的账户。建议导出备份。|연결되면 계정에 자동으로 올립니다. 백업을 내보내 두세요.|La synchronisation se fera dès la connexion. Exportez une sauvegarde.|接続でき次第アカウントに同期します。バックアップの書き出しをお勧めします。
App sẽ đóng lại vài giây để thay bản mới. Bạn mở lại từ biểu tượng Lịch Ta hoặc từ thông báo. Nếu máy hỏi, bấm|The app will close for a few seconds to change version. Reopen it from the Lịch Ta icon or the notification. If asked, tap|应用会关闭几秒以更换版本。请从 Lịch Ta 图标或通知重新打开。若手机询问，请点|새 버전으로 바꾸느라 몇 초간 닫힙니다. Lịch Ta 아이콘이나 알림에서 다시 여세요. 물으면 누르기:|L’application se ferme quelques secondes. Rouvrez-la depuis l’icône ou la notification. Si le téléphone demande, touchez|入れ替えのため数秒閉じます。アイコンか通知から再度開いてください。確認が出たら押す：
App tự giữ một bản mỗi ngày, tối đa 14 ngày. Cài đè bản mới vẫn giữ nguyên.|The app keeps one copy a day, up to # days. Installing over keeps them.|应用每天保留一份，最多#天。覆盖安装后仍保留。|하루 한 벌씩 최대 #일 보관합니다. 덮어 설치해도 유지됩니다.|Une copie par jour, # jours au plus. Conservées après mise à jour.|毎日1つ、最大#日分を保存。上書きしても残ります。
Bạn chưa cho phép dùng cảm biến. Mở lại app rồi thử lần nữa.|Sensor access was not allowed. Reopen the app and try again.|未允许使用传感器，请重新打开应用再试。|센서 사용을 허용하지 않았습니다. 앱을 다시 열어 해 보세요.|Accès au capteur refusé. Rouvrez l’application et réessayez.|センサーの使用が許可されていません。アプリを開き直してください。
Bạn có thể nhập ngày sinh sau, trong mục Hồ sơ.|You can add your birth date later in Profiles.|可稍后在“档案”中填写生日。|생년월일은 나중에 프로필에서 입력할 수 있습니다.|Vous pourrez ajouter votre date de naissance plus tard, dans Profils.|生年月日は後でプロフィールから入力できます。
Bạn đã hủy cài. Bấm Cập nhật ngay khi muốn cài.|Install cancelled. Tap Update now when you are ready.|已取消安装。需要时点“立即更新”。|설치를 취소했습니다. 원할 때 지금 업데이트를 누르세요.|Installation annulée. Touchez Mettre à jour quand vous voulez.|インストールを中止しました。必要な時に「今すぐ更新」を押してください。
Bản cài trên máy|Installed version|已安装版本|설치된 버전|Version installée|インストール済みの版
Bản này chỉ có tranh vẽ. Ảnh thật xem ở bản web hoặc bản Android.|This version shows drawings only. Photos are in the web and Android versions.|此版本仅有插图，照片请看网页版或安卓版。|이 버전은 그림만 있습니다. 사진은 웹이나 안드로이드판에서 보세요.|Dessins seulement ici. Photos dans les versions web et Android.|この版はイラストのみ。写真はWeb版かAndroid版で。
Bản tự lưu trên máy|Automatic copies on this phone|本机自动备份|기기의 자동 저장본|Copies automatiques sur l’appareil|端末の自動保存
Bấm nút bên dưới|Tap the button below|点下方按钮|아래 단추를 누르세요|Touchez le bouton ci-dessous|下のボタンを押す
Cho phép từ nguồn này|Allow from this source|允许来自此来源的应用|이 출처 허용|Autoriser cette source|この提供元のアプリを許可
Bật|Turn on|开启|켜기|Activez|オンにする：
cho Lịch Ta|for Lịch Ta|（Lịch Ta）|(Lịch Ta)|pour Lịch Ta|（Lịch Ta）
Quay lại app, bản mới tự tải và cài|Return to the app; the new version downloads and installs itself|返回应用，新版本会自动下载安装|앱으로 돌아오면 새 버전이 자동으로 설치됩니다|Revenez dans l’application : la nouvelle version s’installe seule|アプリに戻ると新しい版が自動で入ります
Để app tự cập nhật, Android cần bạn cho phép|For automatic updates, Android needs your permission|要自动更新，安卓需要您授权|자동 업데이트를 위해 안드로이드에서 허용이 필요합니다|Pour les mises à jour automatiques, Android demande votre autorisation|自動更新にはAndroidの許可が必要です
một lần duy nhất|just once|仅需一次|한 번만|une seule fois|一度だけ
Chưa bật quyền. App vẫn dùng bình thường, bạn có thể bật sau.|Permission not given. The app still works; you can allow it later.|尚未授权。应用仍可正常使用，可稍后开启。|권한을 켜지 않았습니다. 앱은 그대로 쓸 수 있고 나중에 켜도 됩니다.|Autorisation non donnée. L’application fonctionne, vous pourrez l’activer plus tard.|許可されていません。アプリは使えます。後で許可できます。
Chưa có link cài đặt|No install link yet|暂无安装链接|설치 링크가 없습니다|Pas encore de lien d’installation|インストールリンクがありません
Chưa nghe rõ|Did not hear clearly|没听清|잘 듣지 못했습니다|Mal entendu|聞き取れませんでした
Chưa nghe thấy gì. Bấm micro để thử lại.|Nothing heard. Tap the microphone to try again.|没有听到声音，点麦克风重试。|아무것도 들리지 않았습니다. 마이크를 눌러 다시 해 보세요.|Rien entendu. Touchez le micro pour réessayer.|何も聞こえませんでした。マイクを押して再試行してください。
Chưa nhận được tín hiệu la bàn.|No compass signal yet.|尚未收到指南针信号。|나침반 신호가 아직 없습니다.|Pas encore de signal de boussole.|コンパスの信号がまだありません。
Chưa tải được tệp. Hãy thử lại.|Could not save the file. Try again.|文件未能保存，请重试。|파일을 저장하지 못했습니다. 다시 해 보세요.|Fichier non enregistré. Réessayez.|ファイルを保存できません。もう一度お試しください。
Chưa tải được. Kiểm tra mạng rồi thử lại.|Download failed. Check your connection and try again.|下载失败，请检查网络后重试。|내려받지 못했습니다. 연결을 확인하고 다시 해 보세요.|Échec du téléchargement. Vérifiez la connexion.|ダウンロードできません。通信を確認して再試行してください。
Chưa đồng bộ được|Not synced yet|尚未同步|아직 동기화되지 않음|Pas encore synchronisé|未同期
Các lần lệch nhau hơn 5°, có thể bị nhiễu sắt thép. Hãy ra xa rồi đo lại.|Readings differ by more than #°, perhaps because of metal. Move away and measure again.|各次相差超过#°，可能受钢铁干扰，请远离后重测。|측정값이 #° 넘게 차이 납니다. 쇠붙이 영향일 수 있으니 떨어져서 다시 재세요.|Écart de plus de #°, sans doute à cause du métal. Éloignez-vous et recommencez.|#°以上の差があります。鉄の影響かもしれません。離れて測り直してください。
Các lần đo khớp nhau, có thể dùng.|Readings agree and can be used.|各次测量一致，可以使用。|측정값이 일치해 쓸 수 있습니다.|Les mesures concordent, utilisables.|測定値は一致、使えます。
Nên đo ít nhất 3 lần ở các vị trí khác nhau.|Measure at least # times in different spots.|请在不同位置至少测#次。|다른 자리에서 적어도 #번 재세요.|Mesurez au moins # fois à des endroits différents.|場所を変えて#回以上測ってください。
Cách nhau bằng dấu phẩy hoặc xuống dòng|Separate with commas or new lines|用逗号或换行分隔|쉼표나 줄바꿈으로 나누세요|Séparez par des virgules ou des retours|コンマか改行で区切る
Chỉ lưu trên máy này|Saved only on this phone|仅保存在本机|이 기기에만 저장|Enregistré seulement sur cet appareil|この端末にのみ保存
Chỉ lưu trong tài khoản của bạn|Saved only in your account|仅保存在您的账户|내 계정에만 저장|Enregistré seulement dans votre compte|アカウントにのみ保存
Có bản mới thì app báo để bạn cài đè.|When there is a new version, the app tells you to install it.|有新版本时应用会提示您安装。|새 버전이 있으면 앱이 알려 줍니다.|L’application vous prévient d’une nouvelle version.|新しい版があるとお知らせします。
Có bản mới thì app tự tải, bạn chỉ cần bấm Cập nhật một lần để máy cài.|New versions download by themselves; just tap Update once.|新版本会自动下载，只需点一次“更新”。|새 버전은 자동으로 내려받고 업데이트만 한 번 누르면 됩니다.|Téléchargement automatique ; touchez Mettre à jour une fois.|新しい版は自動で取得され、「更新」を一度押すだけです。
Có bản mới thì app tự tải, rồi tự cài khi bạn rời app. Lần đầu máy cần bạn cho phép một lần. Có máy vẫn hỏi lại, khi đó bấm Cập nhật.|New versions download and install when you leave the app. The phone asks permission once. If it asks again, tap Update.|新版本自动下载，离开应用时自动安装。首次需授权一次；若再次询问，请点“更新”。|새 버전은 자동으로 받아 앱을 나갈 때 설치됩니다. 처음에 한 번 허용이 필요하며 다시 물으면 업데이트를 누르세요.|Téléchargement puis installation quand vous quittez l’application. Une autorisation au début ; si on redemande, touchez Mettre à jour.|新しい版は自動取得し、アプリを離れると入ります。初回のみ許可が必要。再度聞かれたら「更新」を押してください。
App chỉ hỏi số phiên bản, không gửi dữ liệu cá nhân|The app only asks for the version number and sends no personal data|应用只查询版本号，不发送个人数据|앱은 버전 번호만 확인하고 개인 정보는 보내지 않습니다|Seul le numéro de version est demandé, aucune donnée personnelle n’est envoyée|確認するのは版番号だけで、個人データは送りません
Dữ liệu cá nhân lưu riêng trong tài khoản của bạn.|Personal data is kept privately in your account.|个人数据私密保存在您的账户。|개인 정보는 내 계정에 따로 저장됩니다.|Données personnelles gardées dans votre compte.|個人データはアカウントに非公開で保存されます。
Dữ liệu lưu riêng trong tài khoản của bạn|Data is kept privately in your account|数据私密保存在您的账户|데이터는 내 계정에 따로 저장됩니다|Données gardées dans votre compte|データはアカウントに非公開で保存
Dữ liệu đang lưu trên máy này|Data is being saved on this device|数据正保存在本机|데이터를 이 기기에 저장 중|Données enregistrées sur cet appareil|データはこの端末に保存中
Mở app trên điện thoại hay máy tính đều thấy cùng dữ liệu. Người được bạn chia sẻ app không xem được.|You see the same data on phone and computer. People you share the app with cannot see it.|手机和电脑看到相同数据。您分享应用的人看不到。|휴대폰과 컴퓨터에서 같은 데이터를 봅니다. 앱을 공유받은 사람은 볼 수 없습니다.|Mêmes données sur téléphone et ordinateur. Les personnes avec qui vous partagez l’application ne les voient pas.|スマホでもPCでも同じデータが見られます。共有相手には見えません。
Google trên máy|Google on the phone|手机上的 Google|기기의 Google|Google sur l’appareil|端末のGoogle
Hãy mở bằng|Please open with|请用以下浏览器打开：|다음으로 여세요:|Ouvrez avec|次で開いてください：
Hãy mở bằng trình duyệt, vì ứng dụng khác thường xóa dữ liệu khi thoát.|Open in a browser; other apps often erase data on exit.|请用浏览器打开，其他应用退出时常会清除数据。|브라우저로 여세요. 다른 앱은 나갈 때 데이터를 지우는 일이 많습니다.|Ouvrez dans un navigateur ; les autres applications effacent souvent les données.|ブラウザで開いてください。他のアプリは終了時にデータを消すことがあります。
thoát ra là mất dữ liệu|leaving loses your data|退出即丢失数据|나가면 데이터가 사라집니다|quitter efface vos données|終了するとデータが消えます
Hãy mở một nhà đã lưu trước.|Open a saved house first.|请先打开已保存的房屋。|저장한 집을 먼저 여세요.|Ouvrez d’abord une maison enregistrée.|先に保存した家を開いてください。
Nhập tên nhà để lưu.|Enter a house name to save.|请输入房屋名称再保存。|집 이름을 넣어 저장하세요.|Saisissez un nom pour enregistrer.|家の名前を入力して保存してください。
Nhập tên công ty hoặc công việc.|Enter a company or job name.|请输入公司或工作名称。|회사나 일 이름을 입력하세요.|Saisissez une entreprise ou un poste.|会社名か仕事名を入力してください。
Nhà đã lưu|Saved houses|已保存的房屋|저장한 집|Maisons enregistrées|保存した家
Xóa nhà đang mở|Delete the open house|删除当前房屋|열린 집 삭제|Supprimer la maison ouverte|開いている家を削除
Mở|Open|打开|열기|Ouvrir|開く
Không có hạn nặng theo tục cũ.|No serious bad luck by old custom.|按旧俗无重大厄运。|옛 풍속으로 큰 액이 없습니다.|Pas de malchance majeure selon la tradition.|昔の習わしで大きな厄はありません。
Không có tháng nhuận|No leap month|无闰月|윤달 없음|Pas de mois intercalaire|閏月なし
Không tìm thấy sự kiện|No events found|未找到日程|일정을 찾지 못했습니다|Aucun événement trouvé|予定が見つかりません
Không tìm thấy. Thử từ ngắn hơn, hoặc bỏ bớt chữ.|Nothing found. Try a shorter word.|未找到，请用更短的词。|찾지 못했습니다. 더 짧은 말로 해 보세요.|Rien trouvé. Essayez un mot plus court.|見つかりません。短い言葉でお試しください。
Gõ thêm chữ để thu hẹp kết quả.|Type more to narrow the results.|输入更多文字以缩小范围。|글자를 더 넣어 결과를 좁히세요.|Ajoutez des lettres pour affiner.|文字を追加して絞り込んでください。
Không tải được tệp. Đã chép nội dung vào bộ nhớ tạm.|Could not save the file. Its content was copied instead.|无法保存文件，内容已复制到剪贴板。|파일을 저장하지 못해 내용을 복사했습니다.|Fichier non enregistré. Contenu copié.|ファイルを保存できず、内容をコピーしました。
Không đọc được bản lưu này.|This copy cannot be read.|无法读取此备份。|이 저장본을 읽을 수 없습니다.|Copie illisible.|この保存は読めません。
Chưa có bản nào.|No copies yet.|暂无备份。|아직 없습니다.|Aucune copie.|まだありません。
Kết quả đo|Readings|测量结果|측정 결과|Mesures|測定結果
Đo lại từ đầu|Start over|重新测量|처음부터 다시|Recommencer|最初から測る
Ngày không hợp lệ|Invalid date|日期无效|날짜가 올바르지 않습니다|Date invalide|日付が無効です
Ngày này không có trong lịch. Tháng đó có thể thiếu ngày.|This date does not exist. That month may be shorter.|历法中无此日，该月可能天数较少。|달력에 없는 날입니다. 그 달은 날수가 모자랄 수 있습니다.|Cette date n’existe pas. Le mois est peut-être plus court.|この日付は存在しません。その月は日数が少ない可能性があります。
Link chưa đúng. Link phải bắt đầu bằng https://|Link not valid. It must start with https://|链接不正确，须以 https:// 开头|링크가 올바르지 않습니다. https:// 로 시작해야 합니다|Lien invalide. Il doit commencer par https://|リンクが正しくありません。https:// で始めてください
Mã lịch có dạng …@group.calendar.google.com|The calendar ID looks like …@group.calendar.google.com|日历 ID 形如 …@group.calendar.google.com|캘린더 ID는 …@group.calendar.google.com 형태입니다|L’ID ressemble à …@group.calendar.google.com|カレンダーIDは …@group.calendar.google.com の形です
Máy Android thì gửi thẳng file APK được ngay.|On Android you can send the APK file directly.|安卓手机可直接发送 APK 文件。|안드로이드에서는 APK 파일을 바로 보낼 수 있습니다.|Sur Android, envoyez directement le fichier APK.|AndroidならAPKファイルを直接送れます。
Máy bị rung. Giữ yên rồi chốt lại.|The phone moved. Hold still and try again.|手机晃动，请保持静止再确定。|흔들렸습니다. 가만히 두고 다시 확정하세요.|Le téléphone a bougé. Tenez-le immobile et recommencez.|揺れました。静止して再度確定してください。
Máy không cho app tự cài. Hãy tải bằng nút bên trên.|The phone does not allow self-install. Use the download button above.|手机不允许自动安装，请用上方按钮下载。|자동 설치가 허용되지 않습니다. 위 단추로 내려받으세요.|Installation automatique refusée. Utilisez le bouton ci-dessus.|自動インストールできません。上のボタンでダウンロードしてください。
Bản thử nghiệm nội bộ. Kết quả ngày tốt xấu, tử vi, phong thủy chỉ mang tính tham khảo, không dùng thay ý kiến chuyên môn.|Internal test version. Good-day, Tử vi and feng shui results are for reference only and do not replace professional advice.|内部测试版。择日、紫微、风水结果仅供参考，不能代替专业意见。|내부 테스트판입니다. 길흉일, 자미두수, 풍수 결과는 참고용이며 전문가의 의견을 대신하지 않습니다.|Version de test interne. Jours fastes, tử vi et feng shui sont indicatifs et ne remplacent pas un avis professionnel.|内部テスト版です。吉凶日・紫微斗数・風水の結果は参考用で、専門家の意見に代わるものではありません。
Nhập thông tin ngay trong Safari thì khi mở từ màn hình chính|If you enter details in Safari, then from the Home Screen|若在 Safari 中填写，从主屏幕打开时|Safari에서 입력하면 홈 화면에서 열 때|Si vous saisissez dans Safari, depuis l’écran d’accueil|Safariで入力すると、ホーム画面から開いた時に
phải nhập lại từ đầu|you must enter them again|须重新填写|처음부터 다시 입력해야 합니다|il faudra tout ressaisir|最初から入力し直しになります
Safari có thể xóa dữ liệu nếu lâu không mở. Xuất bản sao lưu, thêm Lịch Ta vào MH chính, rồi khôi phục ở đó.|Safari may erase data after a long time unused. Export a backup, add Lịch Ta to the Home Screen and restore it there.|长期不打开，Safari 可能清除数据。请导出备份，将 Lịch Ta 添加到主屏幕后在那里恢复。|오래 열지 않으면 Safari가 데이터를 지울 수 있습니다. 백업한 뒤 홈 화면에 추가하고 거기서 복원하세요.|Safari peut effacer les données après une longue absence. Exportez une sauvegarde, ajoutez Lịch Ta à l’écran d’accueil et restaurez-la.|長く開かないとSafariがデータを消すことがあります。バックアップを書き出し、ホーム画面に追加してから復元してください。
Thêm giờ sinh|Add birth hour|添加出生时辰|태어난 시 추가|Ajouter l’heure de naissance|生まれた時刻を追加
Thêm giờ sinh để đủ bốn trụ|Add the birth hour to complete the four pillars|添加时辰以补全四柱|태어난 시를 더해 사주를 완성하세요|Ajoutez l’heure pour compléter les quatre piliers|時刻を追加して四柱を完成
Thêm giờ sinh để phần này chi tiết hơn.|Add the birth hour for more detail here.|添加出生时辰可获得更详细内容。|태어난 시를 더하면 더 자세해집니다.|Ajoutez l’heure de naissance pour plus de détails.|生まれた時刻を追加すると詳しくなります。
Lá số cần ngày sinh, giờ sinh và giới tính.|The chart needs birth date, hour and sex.|命盘需要出生日期、时辰和性别。|명반에는 생년월일, 시, 성별이 필요합니다.|Le thème demande date, heure et sexe.|命盤には生年月日・時刻・性別が必要です。
Bát tự cần ngày sinh và giờ sinh.|The four pillars need birth date and hour.|八字需要出生日期和时辰。|사주에는 생년월일과 시가 필요합니다.|Les quatre piliers demandent date et heure.|四柱には生年月日と時刻が必要です。
Tư vấn cần ngày sinh, nên có cả giờ sinh.|Advice needs a birth date, ideally with the hour.|咨询需要出生日期，最好有时辰。|상담에는 생년월일이 필요하며 시도 있으면 좋습니다.|Les conseils demandent la date, de préférence avec l’heure.|相談には生年月日が必要で、時刻もあると良いです。
Nhập ngày sinh và giới tính để xem sao hạn, tam tai và 12 tháng trong năm.|Enter birth date and sex to see the yearly star, Tam Tai and the # months.|填写生日和性别，查看流年星、三灾及#个月运势。|생년월일과 성별을 넣으면 올해의 별, 삼재, #달 운세를 봅니다.|Saisissez date et sexe pour voir l’étoile, Tam Tai et les # mois.|生年月日と性別を入力すると、年の星・三災・#か月の運が見られます。
Tranh vẽ minh họa. Chưa tìm được ảnh có giấy phép dùng tự do cho mục này.|Illustration. No freely licensed photo found for this entry.|插图。未找到可自由使用的照片。|삽화. 자유 이용 사진을 찾지 못했습니다.|Illustration. Aucune photo libre trouvée.|イラスト。自由に使える写真が見つかりませんでした。
Trình duyệt này đang chặn lưu dữ liệu. Xem Cài đặt, mục Lưu trên máy.|This browser blocks saving data. See Settings, Saved on this device.|此浏览器阻止保存数据，请查看设置中的本机保存。|이 브라우저가 저장을 막고 있습니다. 설정의 기기 저장을 보세요.|Ce navigateur bloque l’enregistrement. Voir Réglages.|このブラウザは保存をブロックしています。設定の「端末への保存」をご覧ください。
Tính theo năm, tháng, ngày|Based on year, month and day|按年、月、日推算|연, 월, 일로 계산|Selon l’année, le mois et le jour|年・月・日による
Tải chưa xong. App sẽ tự cập nhật khi tải xong.|Still downloading. The app will update when done.|尚未下载完，完成后自动更新。|아직 받는 중입니다. 끝나면 자동으로 업데이트합니다.|Téléchargement en cours. Mise à jour à la fin.|ダウンロード中です。完了後に自動更新します。
Tải xong app tự cài đè, dữ liệu giữ nguyên.|After download the app installs over itself; your data is kept.|下载完成后自动覆盖安装，数据保留。|받은 뒤 자동으로 덮어 설치하며 데이터는 유지됩니다.|Installation automatique après téléchargement, données conservées.|完了後に自動で上書きし、データは残ります。
Tải xong, mở file và bấm|After download, open the file and tap|下载完成后打开文件，点|받은 뒤 파일을 열고 누르기:|Après téléchargement, ouvrez le fichier et touchez|完了後ファイルを開き、押す：
hoặc|or|或|또는|ou|または
Tệp lịch gồm các sự kiện trong 30 năm tới.|The calendar file holds events for the next # years.|日历文件包含未来#年的日程。|캘린더 파일에는 앞으로 #년의 일정이 들어 있습니다.|Le fichier contient les événements des # prochaines années.|カレンダーファイルには今後#年の予定が入っています。
Tệp này không phải bản sao lưu của Lịch Ta.|This file is not a Lịch Ta backup.|此文件不是 Lịch Ta 的备份。|이 파일은 Lịch Ta 백업이 아닙니다.|Ce fichier n’est pas une sauvegarde de Lịch Ta.|このファイルはLịch Taのバックアップではありません。
Đang chờ cảm biến|Waiting for the sensor|等待传感器|센서를 기다리는 중|En attente du capteur|センサー待ち
Đang lấy mẫu, giữ yên|Measuring, hold still|正在采样，请保持静止|측정 중, 움직이지 마세요|Mesure en cours, ne bougez pas|測定中、静止してください
Đặt điện thoại nằm ngang, đầu máy chỉ về hướng cần đo.|Lay the phone flat with its top pointing in the direction to measure.|手机平放，顶端指向待测方向。|휴대폰을 눕히고 윗부분을 잴 방향으로 두세요.|Posez le téléphone à plat, le haut vers la direction à mesurer.|端末を水平に置き、上端を測る方向に向けます。
Máy đang nghiêng. Đặt nằm ngang.|The phone is tilted. Lay it flat.|手机倾斜，请平放。|기울어 있습니다. 눕히세요.|Le téléphone est incliné. Posez-le à plat.|傾いています。水平に置いてください。
Cần hiệu chuẩn: xoay máy theo hình số 8 vài vòng.|Calibrate: move the phone in a figure # a few times.|需校准：将手机按#字形转几圈。|보정 필요: 휴대폰을 #자 모양으로 몇 번 돌리세요.|Calibrage : décrivez quelques # avec le téléphone.|調整が必要：端末を#の字に数回動かしてください。
Máy này không có cảm biến la bàn.|This phone has no compass sensor.|此手机没有指南针传感器。|이 기기에는 나침반 센서가 없습니다.|Cet appareil n’a pas de boussole.|この端末にはコンパスセンサーがありません。
Bản web không đọc được la bàn. Nhập số độ đo bằng la bàn trên máy|The web version cannot read the compass. Enter the degrees from your phone’s compass|网页版无法读取指南针，请输入手机指南针的度数|웹판은 나침반을 읽지 못합니다. 휴대폰 나침반의 도수를 입력하세요|La version web ne lit pas la boussole. Saisissez les degrés de celle du téléphone|Web版はコンパスを読めません。端末のコンパスの度数を入力してください
Đã khôi phục dữ liệu từ bản tự lưu|Data restored from the automatic copy|已从自动备份恢复数据|자동 저장본에서 복원했습니다|Données restaurées depuis la copie automatique|自動保存からデータを復元しました
Đã lấy lại dữ liệu đã lưu trên máy|Saved data recovered|已找回本机保存的数据|기기에 저장된 데이터를 되찾았습니다|Données enregistrées récupérées|端末に保存したデータを回復しました
Đã xóa. Lần mở sau cần kích hoạt lại|Deleted. You will need to activate again next time|已删除，下次打开需重新激活|삭제했습니다. 다음에 다시 활성화해야 합니다|Supprimé. Activation à refaire à la prochaine ouverture|削除しました。次回は再度有効化が必要です
Ảnh lấy từ Wikimedia Commons khi có mạng, tác giả ghi trong từng mục.|Photos come from Wikimedia Commons when online; authors are credited in each entry.|联网时图片来自维基共享资源，作者见各条目。|온라인일 때 사진은 위키미디어 공용에서 오며 작가는 각 항목에 적혀 있습니다.|Photos de Wikimedia Commons en ligne ; auteurs indiqués dans chaque fiche.|写真はオンライン時にウィキメディア・コモンズから取得、作者は各項目に記載。
Sự kiện có giờ được nhắc trước khoảng 30 phút. Sự kiện cả ngày được nhắc lúc 7 giờ sáng. Nếu chọn nhắc trước nhiều ngày, bạn nhận thêm một thông báo lúc 8 giờ sáng hôm đó. Đổi giờ trong Cài đặt.|Timed events remind you about # minutes before. All-day events remind you at #:00. Reminders set days ahead also come at #:00 that day. Change the times in Settings.|有时间的日程约提前#分钟提醒，全天日程在#点提醒。若提前数天提醒，当天#点另有通知。可在设置中更改时间。|시간이 있는 일정은 약 #분 전에, 종일 일정은 #시에 알립니다. 며칠 전 알림은 그날 #시에 한 번 더 옵니다. 설정에서 바꿀 수 있습니다.|Rappel environ # minutes avant les événements à heure fixe, à # h pour la journée entière. Les rappels anticipés arrivent à # h. Modifiable dans Réglages.|時刻のある予定は約#分前、終日の予定は#時に通知。数日前の通知はその日の#時にも届きます。時刻は設定で変更できます。
Tháng âm này có trăng non sát nửa đêm, ngày âm có thể lệch 1 ngày so với lịch chính thức sau này.|This lunar month’s new moon falls close to midnight, so lunar dates may differ by # day from later official calendars.|本农历月新月接近午夜，农历日期可能与日后官方历法相差#天。|이 음력 달의 삭이 자정에 가까워 나중의 공식 달력과 #일 다를 수 있습니다.|La nouvelle lune tombe près de minuit : les dates lunaires peuvent différer de # jour du calendrier officiel.|この月の新月は真夜中に近く、旧暦の日付が後の公式暦と#日ずれる場合があります。
để nói|to speak|说话|말하세요|pour parler|で話せます
micro trên bàn phím|microphone on the keyboard|键盘上的麦克风|키보드의 마이크|micro du clavier|キーボードのマイク
Cung phi|Kua|命卦|명괘|Kua|命卦
Tự khởi chạy|Autostart|自启动|자동 시작|Démarrage automatique|自動起動
(chỉ có trên Android)|(Android only)|（仅安卓）|(안드로이드만)|(Android seulement)|（Androidのみ）
Tết|Tết|春节|설|Têt|テト`);
R(/^(?:NGUYEN GIA GROUP), tác giả ([^.]+)\. (.+)$/, (m, I, c) => { const x = c(m[2]); return x && `NGUYEN GIA GROUP${M(I, ', by ', '，作者 ', ', 제작 ', ', auteur ', '、作者 ')}${m[1]}${vi(I) || I === 2 ? '. ' : '。'}${x}`; });
R(/^([\d.]+ \(\d+\)), cài ngày ([\d/]+)$/, (m, I) => m[1] + M(I, ', installed ', '，安装于 ', ', 설치일 ', ', installée le ', '、インストール日 ') + m[2]);
R(/^Có bản ([\d.]+)$/, (m, I) => M(I, `Version ${m[1]} available`, `有新版本 ${m[1]}`, `${m[1]} 버전이 있습니다`, `Version ${m[1]} disponible`, `${m[1]} が利用できます`));
R(/^Đã có bản ([\d.]+)$/, (m, I) => M(I, `Version ${m[1]} is out`, `新版本 ${m[1]} 已发布`, `${m[1]} 버전이 나왔습니다`, `La version ${m[1]} est sortie`, `${m[1]} が出ました`));
R(/^Đang (tải|cài) bản ([\d.]+)(…?)$/, (m, I) => (m[1] === 'tải' ? M(I, 'Downloading ', '正在下载 ', '내려받는 중 ', 'Téléchargement ', 'ダウンロード中 ') : M(I, 'Installing ', '正在安装 ', '설치 중 ', 'Installation ', 'インストール中 ')) + m[2] + m[3]);
R(/^Tải bản ([\d.]+)$/, (m, I) => M(I, 'Download ', '下载 ', '내려받기 ', 'Télécharger ', 'ダウンロード ') + m[1]);
R(/^Đã (?:tải|có) xong bản ([\d.]+)$/, (m, I) => M(I, `Version ${m[1]} downloaded`, `${m[1]} 已下载`, `${m[1]} 받기 완료`, `Version ${m[1]} téléchargée`, `${m[1]} を取得しました`));
R(/^Máy bạn đang dùng ([\d.]+)\. Bản mới ngày ([\d/]+)\.?$/, (m, I) => M(I, `You are on ${m[1]}. New version dated ${m[2]}.`, `当前版本 ${m[1]}，新版本日期 ${m[2]}。`, `현재 ${m[1]}. 새 버전 날짜 ${m[2]}.`, `Vous utilisez ${m[1]}. Nouvelle version du ${m[2]}.`, `現在 ${m[1]}、新しい版は ${m[2]}。`));
R(/^Máy bạn đang dùng bản$/, (m, I) => M(I, 'You are using version', '当前版本', '현재 버전', 'Vous utilisez la version', '現在の版：'));
R(/^Máy bạn có mạng, nhưng trang cập nhật của (.+) chưa sẵn sàng\. App vẫn dùng bình thường\.?$/, (m, I) => M(I, `You are online, but the ${m[1]} update page is not ready. The app works as usual.`, `网络正常，但 ${m[1]} 更新页面尚未就绪。应用可照常使用。`, `인터넷은 되지만 ${m[1]} 업데이트 페이지가 준비되지 않았습니다. 앱은 그대로 쓸 수 있습니다.`, `Vous êtes en ligne, mais la page de mise à jour de ${m[1]} n’est pas prête. L’application fonctionne normalement.`, `接続されていますが、${m[1]} の更新ページがまだ準備できていません。アプリは通常どおり使えます。`));
R(/^Hồ sơ (.+) chưa có giờ sinh\.?$/, (m, I) => M(I, `${m[1]}’s profile has no birth hour.`, `${m[1]} 的档案没有出生时辰。`, `${m[1]} 프로필에 태어난 시가 없습니다.`, `Le profil de ${m[1]} n’a pas d’heure de naissance.`, `${m[1]} さんのプロフィールに時刻がありません。`));
R(/^Chúc mừng năm mới (.+)$/, (m, I, c) => { const x = m[1].replace(/^(\S+ \S+)(?= \d)/, y => vi(I) ? y : c(y) ?? y); return M(I, 'Happy New Year ', '新年快乐 ', '새해 복 많이 받으세요 ', 'Bonne année ', '新年おめでとう ') + x; });
R(/^(?:đến|Ngày mai là) (Tết|năm mới) (.+)$/, (m, I, c) => { const x = m[2].replace(/^(\S+ \S+)(?= \d)/, y => vi(I) ? y : c(y) ?? y), t = m[1] === 'Tết' ? M(I, 'Tết', '春节', '설', 'Têt', 'テト') : M(I, 'New Year', '新年', '새해', 'nouvel an', '新年'); return m[0].startsWith('đến') ? M(I, `to ${t} ${x}`, `到${x}${t}`, `${x} ${t}까지`, `avant le ${t} ${x}`, `で${x}の${t}`) : M(I, `Tomorrow is ${t} ${x}`, `明天是${x}${t}`, `내일은 ${x} ${t}`, `Demain : ${t} ${x}`, `明日は${x}の${t}`); });
R(/^Còn$/, (m, I) => M(I, '', '还有', '앞으로', 'Encore', 'あと') || 'Still');
R(/^Nhuận tháng (\d+) âm lịch$/, (m, I) => M(I, `Leap lunar month ${m[1]}`, `农历闰${m[1]}月`, `음력 윤${m[1]}월`, `Mois lunaire ${m[1]} redoublé`, `旧暦閏${m[1]}月`));
R(/^(?:Năm (\S+ \S+), con (.+?)\. )?(.+?)\.? ?Tết: ([\d/]+)\.?$/, (m, I, c) => { const a = m[1] && c('Năm ' + m[1]), b = m[2] && c(m[2]), x = c(m[3]); return x && [a && a + (b ? ` (${b})` : ''), x, M(I, 'Tết: ', '春节：', '설: ', 'Têt : ', 'テト：') + m[4]].filter(Boolean).join(vi(I) || I === 2 ? '. ' : '。') + (vi(I) || I === 2 ? '.' : '。'); });
R(/^Cách cúng: (.+)$/, (m, I, c) => { const x = c(m[1]); return x && M(I, 'How to offer: ', '祭拜方法：', '제사 방법: ', 'Comment offrir : ', 'お供えの仕方：') + x; });
R(/^(.+) \(bắt đầu\)$/, (m, I, c) => { const x = c(m[1]); return x && x + M(I, ' (starts)', '（开始）', ' (시작)', ' (début)', '（始まり）'); });
R(/^Chốt lần đo (\d+)$/, (m, I) => M(I, 'Save reading ', '确定第', '측정 확정 ', 'Valider la mesure ', '測定を確定 ') + m[1] + M(I, '', '次测量', '', '', ''));
R(/^Đã chốt ([\d,]+°)$/, (m, I) => M(I, 'Saved ', '已确定 ', '확정 ', 'Validé : ', '確定 ') + m[1]);
R(/^Lần \d+: .+$/, (m, I) => m[0].replace(/Lần (\d+):/g, (x, k) => M(I, `No. ${k}:`, `第${k}次：`, `${k}회:`, `N° ${k} :`, `${k}回目：`)));
R(/^Trung bình ([\d,]+°), (.+), sơn (\S+?)\.?$/, (m, I, c) => { const a = c('hướng ' + m[2]), b = vi(I) ? m[3] : c(m[3]) ?? m[3]; return M(I, `Average ${m[1]}, ${a}, mountain ${b}.`, `平均${m[1]}，${a}，${b}山。`, `평균 ${m[1]}, ${a}, ${b}산.`, `Moyenne ${m[1]}, ${a}, montagne ${b}.`, `平均${m[1]}、${a}、${b}山。`); });
R(/^(.+), sơn (\S+), xây (\d+)$/, (m, I, c) => { const a = c('hướng ' + m[1]), b = vi(I) ? m[2] : c(m[2]) ?? m[2]; return a && M(I, `${a}, mountain ${b}, built ${m[3]}`, `${a}，${b}山，${m[3]}年建`, `${a}, ${b}산, ${m[3]}년 건축`, `${a}, montagne ${b}, bâtie en ${m[3]}`, `${a}、${b}山、${m[3]}年築`); });
R(/^Từ trường (\d+) µT, bị nhiễu\. Hãy ra xa sắt thép\.?$/, (m, I) => M(I, `Magnetic field ${m[1]} µT, disturbed. Move away from metal.`, `磁场${m[1]} µT，受干扰，请远离钢铁。`, `자기장 ${m[1]} µT, 간섭이 있습니다. 쇠붙이에서 떨어지세요.`, `Champ magnétique ${m[1]} µT, perturbé. Éloignez-vous du métal.`, `磁場${m[1]} µT、乱れています。鉄から離れてください。`));
R(/^Tín hiệu tốt(?:, từ trường (\d+) µT)?\.?$/, (m, I) => M(I, 'Good signal', '信号良好', '신호 좋음', 'Bon signal', '信号良好') + (m[1] ? `, ${m[1]} µT` : '') + '.');
R(/^Google Lịch không lặp theo âm lịch, nên lời mời chỉ cho lần tới ([\d/]+)\. Tệp \.ics có đủ (\d+) năm\.?$/, (m, I) => M(I, `Google Calendar cannot repeat by lunar date, so the invitation covers only ${m[1]}. The .ics file has all ${m[2]} years.`, `Google 日历不支持按农历重复，邀请仅限 ${m[1]} 这一次。.ics 文件包含${m[2]}年。`, `구글 캘린더는 음력 반복이 안 되어 초대는 ${m[1]} 한 번만입니다. .ics 파일에는 ${m[2]}년치가 있습니다.`, `Google Agenda ne répète pas selon la lune : l’invitation vaut pour le ${m[1]}. Le fichier .ics couvre ${m[2]} ans.`, `Googleカレンダーは旧暦で繰り返せないため、招待は${m[1]}の1回のみ。.icsファイルには${m[2]}年分あります。`));
R(/^Kết quả nằm ngoài (\d+)–(\d+)\.?$/, (m, I) => M(I, `The result is outside ${m[1]}–${m[2]}.`, `结果超出${m[1]}–${m[2]}年。`, `결과가 ${m[1]}–${m[2]}년을 벗어납니다.`, `Résultat hors de ${m[1]}–${m[2]}.`, `結果は${m[1]}–${m[2]}年の範囲外です。`));
R(/^Đã tạo tệp (.+)$/, (m, I) => M(I, 'File created: ', '已创建文件 ', '파일을 만들었습니다: ', 'Fichier créé : ', 'ファイルを作成：') + m[1]);
R(/^Đã nhập (\d+) mục$/, (m, I) => M(I, `${m[1]} items imported`, `已导入${m[1]}项`, `${m[1]}개 가져옴`, `${m[1]} éléments importés`, `${m[1]}件を取り込みました`));
R(/^(đang dẫn với) (\d+) điểm(\. Chênh ít, nên tìm hiểu thêm trước khi chọn)?\.?$/, (m, I, c) => M(I, `leads with ${m[2]} points.`, `以${m[2]}分领先。`, `${m[2]}점으로 앞섭니다.`, `mène avec ${m[2]} points.`, `が${m[2]}点で先行。`) + (m[3] ? (vi(I) || I === 2 ? ' ' : '') + c('Chênh ít, nên tìm hiểu thêm trước khi chọn') + (vi(I) || I === 2 ? '.' : '。') : ''));
})();
