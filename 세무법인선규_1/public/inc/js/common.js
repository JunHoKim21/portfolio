//공통값

function alertLayer(msg, title, callback) {
    let targetBody = $('body');
    if ($('#layout_header').length == 0) {
        targetBody = $(parent.document.body);
    }

    const rndStr = generateRandomString(10);

    let html = `
    <div class="msg_layer" id="alert_layer_${rndStr}">
        <div class="modal_wrap">
            <div class="scroll_box">
                <div class="modal_cont">
                    <div class="cont">
                        <p class="alertMessage_${rndStr}"></p>
                        <div class="btn_wrap">
                            <button class="btm_btn small" id="alertBtn_${rndStr}">확인</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

    targetBody.append(html);

    const modal = targetBody.find('#alert_layer_' + rndStr);
    const modalMessage = targetBody.find('.alertMessage_' + rndStr);

    // 모달에 제목과 메시지 설정
    //$(modalTitle).text(title);
    modalMessage.html(msg);

    const alertBtn = targetBody.find('#alertBtn_' + rndStr);
    modal.addClass('open');

    // 포커스 제거
    document.activeElement.blur();

    alertBtn.on('click', function () {
        targetBody.find('#alert_layer_' + rndStr).remove();
        if (callback) callback();
    });

    // 엔터 및 스페이스 키 이벤트 처리
    $(document).on('keydown.alertLayer', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const topModal = $('.msg_layer').last();
            if (topModal.length) {
                topModal.find('.btm_btn').click();
            }
        }
    });

    // alertLayer가 닫힐 때 이벤트 핸들러 제거
    alertBtn.on('click', function () {
        $(document).off('keydown.alertLayer');
    });
}

function confirmLayer(message, title, yesCallback, noCallback) {
    let targetBody = $('body');
    if ($('#layout_header').length == 0) {
        targetBody = $(parent.document.body);
    }

    const rndStr = generateRandomString(10);

    let html = `
    <div class="msg_layer" id="confirm_layer_${rndStr}">
        <div class="modal_wrap">
            <div class="scroll_box">
                <div class="modal_cont">
                    <div class="cont">
                        <p class="confirmMessage_${rndStr}"></p>
                        <div class="btn_wrap">
                            <button class="btm_btn small" id="confirmBtn_${rndStr}">확인</button>
                            <button class="btm_btn small wh" id="cancelBtn_${rndStr}" >취소</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

    targetBody.append(html);

    // 모달 요소 가져오기
    const modal = targetBody.find('#confirm_layer_' + rndStr);
    const modalTitle = targetBody.find('.confirmTitle_' + rndStr);
    const modalMessage = targetBody.find('.confirmMessage_' + rndStr);
    const confirmBtn = targetBody.find('#confirmBtn_' + rndStr);
    const cancelBtn = targetBody.find('#cancelBtn_' + rndStr);

    if (title == '') {
        targetBody.find('#confirm_layer_' + rndStr + ' .tit_wrap').hide();
    } else {
        targetBody.find('#confirm_layer' + rndStr + ' .tit_wrap').show();
    }
    // 모달에 제목과 메시지 설정
    modalTitle.text(title);
    modalMessage.html(message);

    // 모달 보이기
    targetBody.find('#confirm_layer_' + rndStr).addClass('open');

    // 포커스 제거
    document.activeElement.blur();


    // 확인 버튼 클릭 시 콜백 함수 호출 및 모달 닫기
    confirmBtn.on('click', function () {
        targetBody.find('#confirm_layer_' + rndStr).remove();
        if (yesCallback) yesCallback();
        $(document).off('keydown.confirmLayer');
    });

    // 취소 버튼 클릭 시 콜백 함수 호출 및 모달 닫기
    cancelBtn.on('click', function () {
        targetBody.find('#confirm_layer_' + rndStr).remove();
        if (noCallback) noCallback();
        $(document).off('keydown.confirmLayer');
    });


    // 엔터 및 스페이스 키 이벤트 처리
    $(document).on('keydown.confirmLayer', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const topModal = $('.msg_layer').last();
            if (topModal.length) {
                topModal.find('#confirmBtn_' + rndStr).click();
            }
        }
    });

    // 모달 외부를 클릭하면 모달 닫기
    $(window).on('click', function (event) {
        if (event.target == modal[0]) {
            targetBody.find('#confirm_layer_' + rndStr).remove();
            if (noCallback) noCallback();
            lenis.start();
        }
    });
}


// 레이어 닫기
function closeMsgLayer() {
    $('.msg_layer').removeClass('open');
}


var loadingYn = 'Y';
var subMenuViewYn = 'N';

//* LNB Navigation */
function activeLNB(id, cnt, n) {
    for (num = 1; num <= parseInt(cnt); num++) {
        $("#Um" + num).removeClass("current");
        $("#Lm" + num).css("visibility", "hidden");
        $("#Lm" + num).css("display", "none");
    }
    $("#Um" + n).addClass("current");
    $("#" + id).css("visibility", "visible"); //해당 ID만 보임
    $("#" + id).css("display", "block"); //해당 ID만 보임
}

function onblueLNB(id) {
    $("#" + id).css("visibility", "hidden");
    $("#" + id).css("display", "none");
}

/*기본형 스타일 끝*/

// 순서 변경에 사용; 드래그시 배경색 및 가로 세로 사이즈 유지에 사용
var fixHelper = function (e, ui) {
    ui.children().each(function () {
        $(this).width($(this).width());
        $(this).height($(this).height());
        $(this).parent().css('background-color', '#f5fdff');

    });
    return ui;
};

function setCookie(name, value, expiredays) {
    var todayDate = new Date();
    todayDate.setDate(todayDate.getDate() + expiredays);
    document.cookie = name + "=" + escape(value) + "; path=/; expires=" + todayDate.toGMTString() + ";"
}

function deleteCookie(cookieName) {
    var expireDate = new Date();
    expireDate.setDate(expireDate.getDate() - 1);
    document.cookie = cookieName + "= " + "; expires=" + expireDate.toGMTString();
}

function CheckPassWord2(password) {
    const regex1 = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()\[\]{};:,.<>\/?|_+=\-])[a-zA-Z\d!@#$%^&*()\[\]{};:,.<>\/?|_+=\-]{8,}$/;
    if (regex1.test(password)) {
        const regex2 = /^[^!@#$%^&*()\[\]{};:,.<>\/?|]+$/;
        if (regex2.test(password)) {
            return false;
        } else {
            return true;
        }
    } else {
        return false;
    }
}

//체크박스 공통함수
function checkToggle(chkid, chknm) {
    if ($('#' + chkid).is(':checked') == true) {
        $('input:checkbox[id^=' + chknm + ']').prop('checked', true);
    } else {
        $('input:checkbox[id^=' + chknm + ']').prop('checked', false);
    }
}

function checkToggle2(obj, chknm) {
    if (obj) {
        $('input:checkbox[id^=' + chknm + ']').prop('checked', true);
    } else {
        $('input:checkbox[id^=' + chknm + ']').prop('checked', false);
    }
}

//ajax 처리 
function ajaxProc(divid, frmnm, urlLink, pa, returnData) {

    if (imageOCRLoading) {
        alertLayer('OCR 처리 중입니다. 잠시 후 다시 시도해주세요.');
        return;
    }

    if (frmnm != '') {
        if (pa != '') {
            pa = $('#' + frmnm).serialize() + '&' + pa;
        } else {
            pa = $('#' + frmnm).serialize();
        }
    }
    if (loadingYn == 'Y') {
        $('#loading').show();
    }
    $.ajax({
        url: urlLink
        , type: 'POST'
        , dataType: 'html'
        , contentType: "application/x-www-form-urlencoded;charset=UTF-8"
        , data: pa
        , beforeSend: function () {
        }
        , success: function (data) {
            $('#loading').hide();
            if (divid != '') {
                $('#' + divid).html(data);
            }
            if (returnData != '') {
                returnData(data);
            }
        }
        , error: function (xhr, ajaxOptions, thrownError) {
            $('#loading').hide();
            alert(xhr.status + " : " + thrownError);
        }

    });
}


//ajax 처리 
function ajaxJsonProc(divid, frmnm, urlLink, pa, returnData) {
    if (frmnm != '') {
        if (pa != '') {
            pa = $('#' + frmnm).serialize() + '&' + pa;
        } else {
            pa = $('#' + frmnm).serialize();
        }
    }
    if (loadingYn == 'Y') {
        $('#loading').show();
    }
    $.ajax({
        url: urlLink
        , type: 'POST'
        , dataType: 'json'
        , contentType: "application/x-www-form-urlencoded;charset=UTF-8"
        , data: pa
        , beforeSend: function () {
        }
        , success: function (data) {

            $('#loading').hide();
            if (divid != '') {
                $('#' + divid).html(data);
            }
            if (returnData != '') {
                returnData(data);
            }
        }
        , error: function (xhr, ajaxOptions, thrownError) {
            $('#loading').hide();
            alert(xhr.status + " : " + thrownError);
        }

    });
}

//ajax 이미지 form 업로드 처리 
function ajaxMultiProc(divid, returnData) {
    if (imageOCRLoading) {
        alertLayer('OCR 처리 중입니다. 잠시 후 다시 시도해주세요.');
        return;
    }

    if (loadingYn == 'Y') {
        $('#loading').show();
    }


    $('#' + divid).ajaxSubmit({
        type: "POST",
        dataType: "html",
        contentType: "application/x-www-form-urlencoded;charset=UTF-8",
        beforeSend: function () {
        },
        uploadProgress: function (event, position, total, percentComplete) {
        },
        success: function (data) {
            $('#loading').hide();
            returnData(data);
        },
        error: function (xhr, ajaxOptions, thrownError) {
            $('#loading').hide();
            alert(xhr.status + " : " + thrownError);
        }
    });
}

//ajax 이미지 form 업로드 처리
function ajaxMultiJsonProc(divid, returnData) {
    if (loadingYn == 'Y') {
        $('#loading').show();
    }
    let formData = new FormData($('#' + divid)[0]);
    console.log(formData);
    $.ajax({
        url: $('#' + divid).attr('action'),
        type: "POST",
        dataType: "json",
        data: formData,
        processData: false,
        contentType: false,
        beforeSend: function () {
        },
        uploadProgress: function (event, position, total, percentComplete) {
        },
        success: function (data) {
            $('#loading').hide();
            returnData(data);
        },
        error: function (xhr, ajaxOptions, thrownError) {
            $('#loading').hide();
            alert(xhr.status + " : " + thrownError);
        }
    });
}

//ajax 이미지 form 업로드 처리
function ajaxMultiProc_new(divid, returnData) {

    if (imageOCRLoading) {
        alertLayer('OCR 처리 중입니다. 잠시 후 다시 시도해주세요.');
        return;
    }

    if (loadingYn == 'Y') {
        $('#loading').show();
    }

    let formData = new FormData($('#' + divid)[0]);

    if (!(typeof commonFileUploadArr === 'undefined')) {
        if (commonFileUploadArr[divid] != undefined) {
            var keys = Object.keys(commonFileUploadArr[divid]);
            $.each(keys, function (k, v) {

                formData.append("commonFileUploadField[]", commonFileUploadArr[divid][v].fileField);
                formData.append(commonFileUploadArr[divid][v].fileField + "MaxCount", commonFileMaxCount[divid][v]);
                formData.append(commonFileUploadArr[divid][v].fileField + "MaxSize", commonFileMaxSize[divid][v]);

                // 파일
                for (let i = 0; i < commonFileUploadArr[divid][v].files.length; i++) {
                    if (commonFileUploadArr[divid][v].files[i] instanceof File) {
                        formData.append(commonFileUploadArr[divid][v].fileField + "FileIdx[]", "");
                        formData.append(commonFileUploadArr[divid][v].fileField + "[]", commonFileUploadArr[divid][v].files[i]);
                        formData.append(commonFileUploadArr[divid][v].fileField + "Type[]", 'SELECTED');
                    } else {
                        // 원래 있던 파일
                        formData.append(commonFileUploadArr[divid][v].fileField + "FileIdx[]", commonFileUploadArr[divid][v].files[i].fileIdx);
                        formData.append(commonFileUploadArr[divid][v].fileField + "Type[]", 'UPLOADED');
                    }
                }
            });
        }
    }

    $.ajax({
        url: $('#' + divid).attr('action'),
        type: "POST",
        dataType: "json",
        data: formData,
        processData: false,
        contentType: false,
        beforeSend: function () {
        },
        uploadProgress: function (event, position, total, percentComplete) {
        },
        success: function (data) {
            $('#loading').hide();
            returnData(data);
        },
        error: function (xhr, ajaxOptions, thrownError) {
            $('#loading').hide();
            alert(xhr.status + " : " + thrownError);
        }
    });
}


//ajax 이미지 form 업로드 처리 
function ajaxFileUploadProc(divid, fileRef, returnData) {
    loadingYn = 'Y';
    if (loadingYn == 'Y') {
        $('#loading').show();
    }

    var form = new FormData();
    form.append("file", $("#" + divid)[0].files[0]);
    form.append("fileRef", fileRef);

    jQuery.ajax({
        url: "/_Prog/common/fileUpload.php"
        , type: "POST"
        , processData: false
        , contentType: false
        , data: form
        , success: function (data) {
            $('#loading').hide();

            if (returnData != '') {
                returnData(data);
            }
        }
        , error: function (jqXHR) {
            alert(jqXHR.responseText);
        }
    });
}

/*
 아래부터 CKEDITOR 세팅에 필요한 함수
 */
const ckEditors = {};
let imageOCRLoading = false;

function isFunction(func) {
    return typeof func === "function";
}

// 커스텀 업로드 어댑터 클래스 - OCR 텍스트를 대체텍스트로 설정
class CustomUploadAdapter {
    constructor(loader, editor) {
        this.loader = loader;
        this.editor = editor;
    }

    upload() {
        return this.loader.file.then(file => new Promise((resolve, reject) => {
            const data = new FormData();
            data.append('upload', file);

            imageOCRLoading = true;

            fetch('/_Ext/ckeditor5/upload.php', {
                method: 'POST',
                body: data,
                credentials: 'include'
            }).then(response => response.json()).then(result => {
                if (result.uploaded === 1) {
                    // OCR 텍스트가 있으면 대체텍스트로 설정
                    const altText = (result.text && result.text.success && result.text.text)
                        ? result.text.text
                        : '';

                    resolve({
                        default: result.url,
                        alt: altText
                    });

                    // 이미지 삽입 후 alt 속성 설정 (약간의 딜레이 후 실행)
                    if (altText) {
                        setTimeout(() => {
                            this._setImageAlt(result.url, altText);
                        }, 100);
                    }
                } else {
                    reject(result.error ? result.error.message : '업로드 실패');
                }
            }).catch(error => {
                reject('업로드 중 오류가 발생했습니다.');
            }).finally(() => {
                imageOCRLoading = false;
            });
        }));
    }

    abort() {
        // 업로드 취소 처리 (필요시 구현)
    }

    // 이미지 alt 속성 설정
    _setImageAlt(imageUrl, altText) {
        const editor = this.editor;
        const model = editor.model;
        const root = model.document.getRoot();

        // 모델에서 해당 URL의 이미지를 찾아서 alt 설정
        model.change(writer => {
            const range = model.createRangeIn(root);
            for (const item of range.getItems()) {
                if (item.is('element', 'imageBlock') || item.is('element', 'imageInline')) {
                    const src = item.getAttribute('src');
                    if (src && src.includes(imageUrl.split('/').pop())) {
                        writer.setAttribute('alt', altText, item);
                    }
                }
            }
        });
    }
}

// 커스텀 업로드 어댑터 플러그인
function customUploadAdapterPlugin(editor) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
        return new CustomUploadAdapter(loader, editor);
    };
}

// OCR 버튼 플러그인 - 이미지 선택 시에만 활성화
function ocrButtonPlugin(editor) {
    // 버튼 등록
    editor.ui.componentFactory.add('ocrButton', locale => {
        // 기존 버튼의 constructor를 안전하게 얻기
        const sampleButton = editor.ui.componentFactory.create('bold');
        const ButtonView = sampleButton.constructor;
        sampleButton.destroy();

        const button = new ButtonView(locale);

        button.set({
            label: 'OCR',
            icon: '<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M1 3v4h2V5h2V3H1zm14 0v2h2v2h2V3h-4zM3 15H1v4h4v-2H3v-2zm14 2v2h-4v2h6v-6h-2zM6 6v8h8V6H6zm2 2h4v4H8V8z"/></svg>',
            tooltip: true,
            withText: false
        });

        // 이미지 선택 상태에 따라 버튼 활성화/비활성화
        const updateButtonState = () => {
            const selection = editor.model.document.selection;
            const selectedElement = selection.getSelectedElement();

            // 이미지가 선택되었는지 확인
            const isImageSelected = selectedElement &&
                (selectedElement.is('element', 'imageBlock') || selectedElement.is('element', 'imageInline'));

            button.isEnabled = isImageSelected;
        };

        // 선택 변경 시 버튼 상태 업데이트
        editor.model.document.selection.on('change', updateButtonState);
        updateButtonState(); // 초기 상태 설정

        // 버튼 클릭 이벤트
        button.on('execute', () => {
            const selection = editor.model.document.selection;
            const selectedElement = selection.getSelectedElement();

            if (!selectedElement) {
                alert('이미지를 선택해주세요.');
                return;
            }

            const imageSrc = selectedElement.getAttribute('src');
            if (!imageSrc) {
                alert('이미지 경로를 찾을 수 없습니다.');
                return;
            }

            // 로딩 표시
            button.isEnabled = false;
            const originalLabel = button.label;
            button.label = 'OCR 처리중...';

            // 서버로 OCR 요청
            fetch('/_Ext/ckeditor5/ocr.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: 'imageUrl=' + encodeURIComponent(imageSrc)
            }).then(response => response.json()).then(result => {
                if (result.success && result.text) {
                    // 이미지의 alt 속성 설정
                    editor.model.change(writer => {
                        writer.setAttribute('alt', result.text, selectedElement);
                    });
                    alert('대체텍스트가 설정되었습니다:\n' + result.text);
                } else {
                    alert('OCR 처리 실패: ' + (result.error || '알 수 없는 오류'));
                }
            }).catch(error => {
                alert('OCR 요청 중 오류가 발생했습니다.');
                console.error(error);
            }).finally(() => {
                // 버튼 상태 복원
                button.label = originalLabel;
                updateButtonState();
            });
        });

        return button;
    });
}


// 휴대폰 형식
$(document).on("input", ".phoneNumberFormat", function () {
    let value = $(this).val().replace(/[^0-9]/g, "");

    // 숫자 11자리까지만 허용
    value = value.slice(0, 11);

    if (value.startsWith('02')) {
        if (value.length > 2 && value.length < 6) {
            value = value.replace(/(\d{2})(\d{1,3})/, "$1-$2");
        } else if (value.length >= 6 && value.length <= 9) {
            value = value.replace(/(\d{2})(\d{3})(\d{1,4})/, "$1-$2-$3");
        } else if (value.length >= 10) {
            value = value.replace(/(\d{2})(\d{4})(\d{4})/, "$1-$2-$3");
        }
    } else {
        if (value.length > 3 && value.length < 8) {
            value = value.replace(/(\d{2,3})(\d{1,4})/, "$1-$2");
        } else if (value.length >= 8) {
            value = value.replace(/(\d{2,3})(\d{3,4})(\d{4})/, "$1-$2-$3");
        }
    }

    $(this).val(value);
});

// 지역번호(사무실/지점) 형식
$(document).on("input", ".telNumberFormat", function () {
    let value = $(this).val().replace(/[^0-9]/g, "");

    // 최대 11자리까지만 허용
    value = value.slice(0, 11);

    let formattedValue = '';

    // 02로 시작하는 서울 지역번호: 02-XXX-XXXX 또는 02-XXXX-XXXX
    if (value.startsWith('02')) {
        if (value.length > 2 && value.length < 6) {
            formattedValue = value.replace(/(\d{2})(\d{1,4})/, "$1-$2");
        } else if (value.length === 6) {
            // 02-XXX-X 형태
            formattedValue = value.replace(/(\d{2})(\d{3})(\d{1})/, "$1-$2-$3");
        } else if (value.length > 6 && value.length < 10) {
            // 6자리 초과: 중간번호가 3자리면 02-XXX-XXXX, 4자리면 02-XXXX-XXX
            if (value.length === 9) {
                // 9자리: 02-XXX-XXXX
                formattedValue = value.replace(/(\d{2})(\d{3})(\d{4})/, "$1-$2-$3");
            } else {
                // 7~8자리
                formattedValue = value.replace(/(\d{2})(\d{3,4})(\d{1,4})/, "$1-$2-$3");
            }
        } else if (value.length >= 10) {
            // 10자리: 02-XXXX-XXXX
            formattedValue = value.replace(/(\d{2})(\d{4})(\d{4})/, "$1-$2-$3");
        } else {
            formattedValue = value;
        }
    }
    // 기타 지역번호 (031, 032 등): 0XX-XXX-XXXX 또는 0XX-XXXX-XXXX
    else if (value.startsWith('0')) {
        if (value.length > 3 && value.length < 7) {
            formattedValue = value.replace(/(\d{3})(\d{1,4})/, "$1-$2");
        } else if (value.length === 7) {
            // 0XX-XXX-X
            formattedValue = value.replace(/(\d{3})(\d{3})(\d{1})/, "$1-$2-$3");
        } else if (value.length > 7 && value.length < 11) {
            // 7자리 초과
            if (value.length === 10) {
                // 10자리: 0XX-XXX-XXXX
                formattedValue = value.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
            } else {
                // 8~9자리
                formattedValue = value.replace(/(\d{3})(\d{3,4})(\d{1,4})/, "$1-$2-$3");
            }
        } else if (value.length >= 11) {
            // 11자리: 0XX-XXXX-XXXX
            formattedValue = value.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3");
        } else {
            formattedValue = value;
        }
    } else {
        formattedValue = value;
    }

    $(this).val(formattedValue);
});

// 이메일 형식에 클래스 추가해서 정규식으로 포맷처리
$(document).on("compositionstart", ".emailFormat", function () {
    $(this).data('composing', true);
}).on("compositionend", ".emailFormat", function () {
    $(this).data('composing', false);
    $(this).val($(this).val().replace(/[^a-z0-9@_.-]/gi, ''));
}).on("input", ".emailFormat", function () {
    if (!$(this).data('composing')) {
        $(this).val($(this).val().replace(/[^a-z0-9@_.-]/gi, ''));
    }
});

// 숫자만 입력 가능하도록 처리
$(document).on("input", ".numberFormat", function () {
    $(this).val($(this).val().replace(/[^0-9]/g, ""));
});

// 숫자와 점(.)만 입력 가능하도록 처리 (소수점 입력용)
$(document).on("input", ".decimalFormat", function () {
    let value = $(this).val();
    // 숫자와 점만 허용
    value = value.replace(/[^0-9.]/g, "");
    // 점이 여러 개인 경우 첫 번째만 유지
    const parts = value.split(".");
    if (parts.length > 2) {
        value = parts[0] + "." + parts.slice(1).join("");
    }
    $(this).val(value);
});

//import LineHeight from '/_Ext/ckeditor5/plugins/lineheight.js';
function createCKEditor5(renderTo, options, callback) {
	let plugins = ['Title','Markdown','MediaEmbed'];
	if(options != null && options == 'Image'){
		plugins = ['Title','Markdown','MediaEmbed','ImageInsert'];
	}

	renderTo = renderTo || "ckeditor";
	//var $headers = headerWithAuth({});
	return ClassicEditor.create($('#'+renderTo).get(0), {
		//extraPlugins: [uploadAdapterPlugin],

		removePlugins: plugins,
		/*
		 mediaEmbed: {
		 previewsInData: true,
		 extraProviders: [
		 {
		 name: "me",
		 url: /^.*\/download/,
		 html: match => {
		 const id = match[ 1 ];
		 return 'hello';
		 }
		 },
		 ],
		 },
		 image: {
		 // Configure the available styles.
		 styles: ["alignLeft", "alignCenter", "alignRight"],
		 // You need to configure the image toolbar, too, so it shows the new style
		 // buttons as well as the resize buttons.
		 toolbar: [
		 "imageStyle:alignLeft",
		 "imageStyle:alignCenter",
		 "imageStyle:alignRight",
		 "|",
		 "imageTextAlternative",
		 ],
		 },
		 */

		sourceEditing: {
			autoFormat: false,
			keepSourceStructure: true,
			allowedContent: true,
		},
		pasteFilter: null,
		allowedContent: true,
		htmlSupport: {
			allow: [
				{
					name: /.*/,
					attributes: true,
					classes: true,
					elements: true,
					styles: true
				}
			]
		},
		fontSize: {
			options: [ 13, 14,15,16,17,20,25,30 ],
			supportAllValues: true
		},
		fontFamily : {
			options: [
				'default',
				'Noto Sans KR, sans-serif',
				'나눔고딕',
				'나눔바른고딕',
				'나눔명조,Nanum Myeongjo, serif',
				'나눔스퀘어,NanumSquare, sans-serif',
				'굴림,Gulim',
				'돋움,Dotum',
				'바탕,Batang',
				'궁서,Gungsuh',
				'맑은 고딕,Malgun',
				'Arial,arial',
			]
		},
		/*
		 // full option
		 toolbar: {
		 items :[
		 'Heading','Bold','Italic','Link','BulletedList','NumberedList','|','Outdent','Indent'
		 ,'ImageUpload','BlockQuote','InsertTable','MediaEmbed','Undo','Redo','Alignment','FontBackgroundColor','FontColor','FontFamily','Highlight','FontSize','HorizontalLine'
		 ,'CodeBlock','Code','FindAndReplace','HtmlEmbed','ImageInsert','MathType','ChemType','PageBreak','RemoveFormat','SourceEditing','SpecialCharacters','Strikethrough','Style'
		 ,'Subscript','Superscript','TextPartLanguage','TodoList','Wproofreader','Underline'
		 ],
		 shouldNotGroupWhenFull: true
		 },
		 */
		toolbar: {
			items : [
				'SourceEditing','Heading','Bold','Italic','Link','BulletedList','NumberedList','|'
				,'ImageInsert','InsertTable','MediaEmbed','Alignment','FontBackgroundColor','FontColor','FontFamily','FontSize','HorizontalLine'
				,'FindAndReplace','Strikethrough'
				,'Underline','Blockquote'
			],
			shouldNotGroupWhenFull: true
		},
		simpleUpload: {
			// The URL that the images are uploaded to.
			uploadUrl: '/_Ext/ckeditor5/upload.php',

			// Enable the XMLHttpRequest.withCredentials property.
			withCredentials: true,

			// Headers sent along with the XMLHttpRequest to the upload server.
			headers: {
				'X-CSRF-TOKEN': 'CSRF-Token',
				Authorization: 'Bearer <JSON Web Token>'
			}
		},image: {
			// Configure the available styles.
			styles: ['full',
				'side',
				'alignLeft',
				'alignCenter',
				'alignRight',
				'breakText'],
			// You need to configure the image toolbar, too, so it shows the new style
			// buttons as well as the resize buttons.

			toolbar: [
				'imageStyle:full',
				'imageStyle:side',
				'|',
				'toggleImageCaption',
				'imageTextAlternative',
				'|',
				'imageStyle:alignLeft',
				'imageStyle:alignCenter',
				'imageStyle:alignRight',
				'|',
				'imageStyle:breakText',
				'|',
				'imageResize',
			],
		},
	})
	.then((editor) => {
		editor.on( 'init', () => {
			// 초기화가 완료된 후 수행할 작업
			$('#ck-editor__aria-label_'+ckEditors[ renderTo ].id).closest('button').click(function() {
				// 소스편집 모드가 활성화되어 있지 않은 경우
				const data = ckEditors[ renderTo ].getData();
				if ( !ckEditors[ renderTo ].config.sourceEditing ) {
					// 에디터의 현재 내용을 백업
					// 소스편집 모드를 활성화
					ckEditors[ renderTo ].config.sourceEditing = true;
					// 에디터의 내용을 백업된 내용으로 복원
				} else { // 소스편집 모드가 활성화된 경우
					// 에디터의 현재 내용을 백업
					// 소스편집 모드를 비활성화
					ckEditors[ renderTo ].config.sourceEditing = false;
					// 에디터의 내용을 백업된 내용으로 복원
				}
				ckEditors[ renderTo ].setData( data );
			});
		});
		const editorElement = editor.ui.view.editable.element;
		let previousStyle = editorElement.getAttribute('style') || '';  // 초기 style 값을 저장

		// ResizeObserver 인스턴스 생성
		const resizeObserver = new ResizeObserver(() => {
			previousStyle = editorElement.getAttribute('style');  // 크기 변경 시 style 값을 저장
		});

		resizeObserver.observe(editorElement);  // 에디터 엘리먼트에 ResizeObserver 바인딩

		editor.ui.focusTracker.on('change:isFocused', (event, name, isFocused) => {
			editorElement.setAttribute('style', previousStyle);  // 포커스를 다시 얻을 때 저장된 style 값을 적용
		});
		ckEditors[ renderTo ] = editor;
		//target = editor;
		//window.ckeditor = editor;
		if (isFunction(callback)) {
			callback(editor);
		}
	})
	.catch((error) => {
		console.error("There was a problem initializing the editor.", error);
	});
}

/*
 여기까지 CKEDITOR 세팅에 필요한 함수
 */


/*모달*/


function openModal(modalName, params = '') {
    let pa = ''
    if (params != null && params != '') pa += params;
    ajaxProc('modalView', '', '/_Prog/common/modal/' + modalName + '.php', pa, openModalEnd);
}

function openModalEnd(v) {

    if (v != 'accessDenied') {
        $('select').niceSelect();
        $('.modal:not(#loginBox):not(#ModalDisease)').addClass('open');
        $("html").addClass("scroll_none");
    } else {
        alert('로그인이 필요한 서비스입니다.');
        openModal('login_1');
    }

    if (window.innerWidth > 1240) {
        // lenis.stop();
    }

    $("html").addClass("scroll_none")
    $(".modal").scrollTop(0);
}


function modalClose(type) {
    if (type != null) {
        if (confirm('팝업을 닫으시겠습니까? 입력하신 정보는 모두 초기화 됩니다.')) {
            $('.modal').find('input[type=text]').val('');
            $('.modal').find('input[type=tel]').val('');
            $(".modal").removeClass("open");
            $('html').removeClass('scroll_none');
        }
    } else {
        var modalVideo = document.querySelector(".modal_cont video");
        if (modalVideo) {
            modalVideo.pause();
        }

        $('.modal').find('input[type=text]').val('');
        $('.modal').find('input[type=tel]').val('');
        $(".modal").removeClass("open");
        $('html').removeClass('scroll_none');
        $('.modal_cont.video_modal').empty();
    }

    $("html").removeClass("scroll_none")


}

function openOverModal(modalName, params = '') {
    let pa = ''
    if (params != null && params != '') pa += params;
    ajaxProc('modalOverView', '', '/_Prog/common/modal/' + modalName + '.php', pa, openOverModalEnd);
}

function openOverModalEnd(v) {
    $("html").addClass("scroll_none")
    $(".over_modal").addClass("open");
    $(".over_modal").scrollTop(0);
}

function overModalClose(type) {
    if (type != null) {
        if (confirm('팝업을 닫으시겠습니까? 입력하신 정보는 모두 초기화 됩니다.')) {
            $('.over_modal').find('input[type=text]').val('');
            $('.over_modal').find('input[type=tel]').val('');
            $(".over_modal").removeClass("open");
            $('html').removeClass('scroll_none');
        }
    } else {
        $('.over_modal').find('input[type=text]').val('');
        $('.over_modal').find('input[type=tel]').val('');
        $(".over_modal").removeClass("open");
        $('html').removeClass('scroll_none');
    }
}

function escKeyupModalClose(type = 'over') {
    if (type == 'over') {
        $(".over_modal").removeClass("open");
    } else {
        $(".modal").removeClass("open");
    }
}

/*모달*/


//랜덤문자생성
function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
    }

    return result;
}

// 정규식

//비밀번호
function validatePassword(password) {
    if (password.length < 8) {
        return '비밀번호는 8자 이상이어야 합니다.';
    }

    if (!/[A-Za-z]/.test(password)) {
        return '영문자를 포함해야 합니다.';
    }

    if (!/[0-9]/.test(password)) {
        return '숫자를 포함해야 합니다.';
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        return '특수문자를 포함해야 합니다.';
    }

    return true;  // 또는 return ''; (유효한 경우)
}

//휴대전화
function validatePhone(phone) {
    const regex = /^\d{3}-\d{3,4}-\d{4}$/;
    return regex.test(phone);
}

//이메일
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

//숫자인지
function validateNumber(number) {
    const regex = /^\d+$/;
    return regex.test(number);
}

//정규식


function insertLog(type, title, callbak) {
    let pa = 'type=' + type;
    if (title != null) {
        pa += '&title=' + title;
    }

    ajaxProc('', '', '/_Prog/common/logProc.php', pa, callbak);
}

// 클릭 로그 전용 함수 (tb_click_log 테이블 사용)
function insertClickLog(title, callback) {
    if (title == null || title == '') return;
    ajaxProc('', '', '/_Prog/common/clickLogProc.php', 'title=' + encodeURIComponent(title), callback);
}

// 클릭 로그 후 링크 이동
function insertClickLogLink(title, link) {
    insertClickLog(title, function () {
        if (link && link != '') {
            location.href = link;
        }
    });
}

// 쿠키 가져오기
function getCookie(name) {
    let cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        let [key, value] = cookie.trim().split('=');
        if (key === name) {
            return value;
        }
    }
    return '';
}

// 쿠키 설정
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + value + expires + "; path=/";
}

function scrollMove(div, hei) {
    var offset = $(div).offset();
    var top = 0;
    if (hei != '') {
        top = offset.top + parseInt(hei);
    } else {
        top = offset.top;
    }
    $('html, body').animate({ scrollTop: top }, 400);
}


// 부드러운 스크롤 이동 함수
function smoothScrollTo(element) {
    if (element && element.length > 0) {
        $('html, body').animate({
            scrollTop: element.offset().top + 150
        }, 1000);
    }
}

function refreshCaptcha() {
    document.getElementById('captchaImg').src = '/_Ext/captcha/captcha.php?' + Math.random();
}

function snsShare(type, title, url, description, imageUrl) {
    title = title || document.title;
    url = url || window.location.href;
    description = description || '';
    imageUrl = imageUrl || window.location.origin + '/inc/img/common/og_image.png';

    var shareUrl = '';
    var windowName = '';
    var windowSize = '';

    switch (type) {
        case 'band':
            shareUrl = 'https://band.us/plugin/share?body=' + encodeURIComponent(title) + '&route=' + encodeURIComponent(url);
            windowName = 'band_share';
            windowSize = 'width=500,height=600';
            break;

        case 'twitter':
            shareUrl = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url);
            windowName = 'twitter_share';
            windowSize = 'width=550,height=420';
            break;

        case 'facebook':
            shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
            windowName = 'facebook_share';
            windowSize = 'width=600,height=400';
            break;

        case 'naver':
            shareUrl = 'https://blog.naver.com/openapi/share?url=' + encodeURIComponent(url) + '&title=' + encodeURIComponent(title);
            windowName = 'naver_share';
            windowSize = 'width=600,height=400';
            break;

        case 'kakao':
            if (typeof Kakao === 'undefined') {
                alert('카카오톡 공유 기능을 사용할 수 없습니다.');
                return;
            }
            if (!Kakao.isInitialized()) {
                Kakao.init('YOUR_KAKAO_JAVASCRIPT_KEY');
            }
            Kakao.Share.sendDefault({
                objectType: 'feed',
                content: {
                    title: title,
                    description: description,
                    imageUrl: imageUrl,
                    link: {
                        mobileWebUrl: url,
                        webUrl: url
                    }
                },
                buttons: [{
                    title: '자세히 보기',
                    link: {
                        mobileWebUrl: url,
                        webUrl: url
                    }
                }]
            });
            return;

        default:
            console.error('Unknown share type:', type);
            return;
    }

    window.open(shareUrl, windowName, windowSize);
}