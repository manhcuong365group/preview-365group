var lazyLoadInstance = new LazyLoad({
    // Your custom settings go here
});
function isMobile() {
    if(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        return true;
    } else {
        return false;
    }
}
function InitCarousel() {
    $(".slider-banner").owlCarousel({
        items: 1,
        loop: !0,
        dots: !0,
        margin: 5,
        autoplay: !0,
        autoplayTimeout: 1e4,
        autoplayHoverPause: !0,
        lazyLoad: false,
        autoHeight: !0
    });
    $(".game-slider").owlCarousel({
        items: 1,
        loop: !0,
        dots: !0,
        autoHeight: !0,
        lazyLoad: !0
    });
    let owl_detail = $(".detail-slider").owlCarousel({
        items: 1,
        loop: !1,
        rewind: !0,
        dots: 0,
        autoplay: !1,
        lazyLoad: !0,
        nav: !0,
        autoplayTimeout: 2e3,
        autoplayHoverPause: !0
    });
    owl_detail.on('changed.owl.carousel', function(event) {
        let items     = event.item.count;
        let item      = event.item.index;
        let position  = parseInt(item) + 1;
        let counter_tag = $(this).parent().find('.total-slider .counter');
        counter_tag.html('('+ position +'/'+ items +')');
    });
    $(".media-slider-mobile").owlCarousel({
        items:1,
        lazyLoad:true,
        loop:true,
        margin:0,
        dots:false,
        nav: false
    });
}
function InitOwlCarousel() {
    // Begin Home Main Slider
    function f(t) {
        var r = t.item.count - 1,
            i = Math.round(t.item.index - t.item.count / 2 - 0.5);
        i < 0 && (i = r);
        i > r && (i = 0);
        n.find(".owl-item").removeClass("synced").eq(i).addClass("synced");
        var u = n.find(".owl-item.active").length - 1,
            f = n.find(".owl-item.active").first().index(),
            e = n.find(".owl-item.active").last().index();
        i > e && n.data("owl.carousel").to(i, 100, !0);
        i < f && n.data("owl.carousel").to(i - u, 100, !0);
    }
    function e(n) {
        if (u) {
            var i = n.item.index;
            t.data("owl.carousel").to(i, 100, !0);
        }
    }
    var i = $(".homebanner"),
        t = i.find("#sync1"),
        n = i.find("#sync2"),
        r = 5,
        u = !1;
    t.owlCarousel({
        items: 1,
        slideSpeed: 5e3,
        autoplayHoverPause: !0,
        nav: !0,
        autoplay: !0,
        loop: !0,
        dots: !1,
        lazyLoad: !0,
        responsiveRefreshRate: 200
    }).on("changed.owl.carousel", f);
    n.on("initialized.owl.carousel", function () {
        n.find(".owl-item").eq(0).addClass("synced");
    }).owlCarousel({
        items: r,
        nav: !1,
        smartSpeed: 200,
        slideSpeed: 500,
        slideBy: r,
        dots: !1,
        responsiveRefreshRate: 100
    }).on("changed.owl.carousel", e);
    n.on("click", ".owl-item", function (n) {
        n.preventDefault();
        var i = $(this).index();
        t.data("owl.carousel").to(i, 300, !0);
    });
    // End Home Main Slider

    $(".slider-promo").owlCarousel({
        nav: !0,
        items: 5,
        slideBy: "page",
        rewind: !0,
        dots: !1,
        margin: 10,
        lazyLoad: true,
        smartSpeed: 100
    });
    $(".trademark-slider, .product-news-slider, .focus-news-slider").owlCarousel({
        nav: !0,
        items: 3,
        dots: !1,
        margin: 10,
        rewind: !0 ,
        lazyLoad: false
    });
    $(".service-other-slider, .news-other-slider").owlCarousel({
        nav: !0,
        items: 3,
        dots: !1,
        margin: 30,
        rewind: !0 ,
        lazyLoad: true
    });
    $(".faq-other-slider").owlCarousel({
        nav: !0,
        items: 3,
        dots: !1,
        margin: 30,
        rewind: !0 ,
        lazyLoad: true
    });
    $(".slider-bannertop").owlCarousel({
        items: 1,
        loop: !1,
        rewind: !0,
        dots: !0,
        autoplay: !1,
        lazyLoad: !0,
        nav: !0,
        autoplayTimeout: 2e3,
        autoplayHoverPause: !0
    });
    let owl_detail = $(".detail-slider").owlCarousel({
        items: 1,
        loop: !1,
        rewind: !0,
        dots: 0,
        autoplay: !1,
        lazyLoad: !0,
        nav: !0,
        autoplayTimeout: 2e3,
        autoplayHoverPause: !0
    });
    owl_detail.on('changed.owl.carousel', function(event) {
        let items     = event.item.count;
        let item      = event.item.index;
        let position  = parseInt(item) + 1;
        let counter_tag = $(this).parent().find('.total-slider .counter');
        counter_tag.html('('+ position +'/'+ items +')');
    });
    let owl_media_slider = $(".media-slider").owlCarousel({
        items:1,
        lazyLoad:true,
        loop:true,
        margin:0,
        dots:false,
        nav: true
    });
    owl_media_slider.on('changed.owl.carousel', function(event) {
        let current  = event.item.index;
        let bg_color = $(event.target).find(".owl-item").eq(current).find("a").data('background-color');
        let bgc_left = $(event.target).find(".owl-item").eq(current).find("a").data('bgc-left');
        let bgc_right = $(event.target).find(".owl-item").eq(current).find("a").data('bgc-right');

        if (!validate.isEmpty(bgc_left) && !validate.isEmpty(bgc_right)) {
            $('.banner-media').css('background-image', 'linear-gradient(to right, '+ bgc_left +', '+ bgc_right +')');
            $('.banner-media').css('background-color', 'none');
        } else {
            if (bg_color != '') {
                $('.banner-media').css('background-color', bg_color);
            } else {
                $('.banner-media').css('background-color', '#444444');
            }
            $('.banner-media').css('background-image', 'none');
        }
    });
}
function seeMoreItems(module){
    // Toggle
    toggleLoading('loading');

    $('.see-more-text').hide();
    $('.see-more-icon').show();

    let page = $('#page').val();
    let category_id = $('#category_id').val();
    let keyword     = '';
    let topic_id    = '';
    let is_recruit  = '';
    let is_product  = '';
    let product_id  = '';
    let s_cat_ids    = '';
    if (module == 'faq') {
        keyword = $('#keyword').val();
    }
    if (module == 'news') {
        topic_id    = $('#topic_id').val();
        is_recruit  = $('#is_recruit').val();
        is_product  = $('#is_product').val();
        product_id  = $('#product_id').val();
    }
    if (module == 'service') {
        product_id  = $('#product_id').val();
    }
    if (module == 'search') {
        keyword = $('#search-keyword').val();
        $(".psc-items-news .psc-item-news.active").each(function(){
            if (s_cat_ids == '') {
                s_cat_ids = $(this).data('id');
            } else {
                s_cat_ids = s_cat_ids + ',' + $(this).data('id');
            }
        });
        module = 'news';
    }
    $.ajax({
        url: base_url + '/'+ module +'/see-more/' + page + '/' + category_id + '?keyword=' + keyword
            + '&topic_id='+topic_id + '&is_recruit='+is_recruit + '&is_product='+is_product + '&product_id='+product_id
            + '&s_cat_ids='+s_cat_ids,
        type: "GET",
        success: function (obj) {
            if (obj.success) {
                $('#page').val(obj.page);
                if (obj.end) {$('.see-more').hide();}

                let text = '';
                $.each(obj.items, function(key, item) {
                    if (module == 'faq') {
                        text += '<li>';
                        text += '<a href="'+ item.link +'">';
                        text += '<img src="'+ item.picture +'" alt="'+ item.title +'">';
                        text += '<h3>'+ item.title +'</h3>';
                        text += '<div>';
                        text += '<label>'+ item.category_name +'</label>';
                        text += '<span class="dot_">•</span>';
                        text += '<label>'+ item.created_at +'</label>';
                        text += '</div>';
                        text += '<div class="clear"></div>';
                        text += '</a>';
                        text += '</li>';
                    } else {
                        text += '<li>';
                        text += '<a href="'+ item.link +'">';
                        text += '<div class="tempvideo">';
                        text += '<img class="lazy" data-src="'+ item.picture +'" alt="'+ item.title +'">';
                        text += '</div>';
                        text += '<h3 class="titlecom">'+ item.title +'</h3>';
                        text += '<div class="timepost margin"><span>'+ item.created_at +'</span></div>';
                        text += '</a>';
                        text += '</li>';
                    }
                });

                $('#main-list').append(text);
                $('.see-more-text').show();
                $('.see-more-icon').hide();
            } else {
                $('.see-more-text').show();
                $('.see-more-icon').hide();
            }
            toggleLoading('finish');
            lazyLoadInstance.update();
        },
        error: function (e) {
            $('.see-more-text').show();
            $('.see-more-icon').hide();
            toggleLoading('finish');
        }
    });
}
function seeMoreMobileItems(module){
    // Toggle
    toggleLoading('loading');

    $('.see-more-text').hide();
    $('.see-more-icon').show();

    let page = $('#page').val();
    let category_id = $('#category_id').val();
    let keyword     = '';
    let topic_id    = '';
    let is_recruit  = '';
    let is_product  = '';
    let is_mobile   = 1;
    let s_cat_ids    = '';

    if (module == 'faq') {
        keyword = $('#keyword').val();
    }
    if (module == 'news') {
        topic_id    = $('#topic_id').val();
        is_recruit  = $('#is_recruit').val();
        is_product  = $('#is_product').val();
    }
    if (module == 'search') {
        keyword = $('#search-keyword').val();
        $(".psc-items-news .psc-item-news.active").each(function(){
            if (s_cat_ids == '') {
                s_cat_ids = $(this).data('id');
            } else {
                s_cat_ids = s_cat_ids + ',' + $(this).data('id');
            }
        });
        module = 'news';
    }
    $.ajax({
        url: base_url + '/'+ module +'/see-more/' + page + '/' + category_id + '?keyword=' + keyword
            + '&topic_id='+topic_id + '&is_recruit='+is_recruit + '&is_product='+is_product + '&is_mobile='+is_mobile
            + '&s_cat_ids='+s_cat_ids,
        type: "GET",
        success: function (obj) {
            if (obj.success) {
                $('#page').val(obj.page);
                if (obj.end) {$('.see-more-mobile').hide();}

                let text = '';
                $.each(obj.items, function(key, item) {
                    text += '<li>';
                    text += '<a href="'+ item.link +'" class="linkimg">';
                    text += '<img width="100" height="70" src="'+ item.picture +'" alt="'+ item.title +'">';
                    text += '</a>';
                    text += '<div>';
                    text += '<h3 className="titlecom notop"><a href="'+ item.link +'">'+ item.title +'</a></h3>';
                    text += '<span className="timepost margin">'+ item.created_at +'</span>'
                    text += '</div>';
                    text += '</li>';
                });

                $('#news-list-mobile').append(text);
                $('.see-more-text').show();
                $('.see-more-icon').hide();
            } else {
                $('.see-more-text').show();
                $('.see-more-icon').hide();
            }
            toggleLoading('finish');
            lazyLoadInstance.update();
        },
        error: function (e) {
            $('.see-more-text').show();
            $('.see-more-icon').hide();
            toggleLoading('finish');
        }
    });
}
function changeDistrict(province_id, district_tag_tmp = ''){
    let district_tag = !validate.isEmpty(district_tag_tmp) ? district_tag_tmp : 'district';
    let text = '<option value="0">Quận / Huyện</option>';
    if (province_id == 0 || province_id == '') {
        $('#' + district_tag).html(text);
        $('#' + district_tag).trigger('change');

        if (district_tag == 'district') {
            $('#ward').html('<option value="0">Phường / Xã</option>');
            $('#ward').trigger('change');
        }

        return false;
    }
    $.ajax({
        url: base_url + "/district/" + province_id,
        type: "GET",
        async: true,
        dataType: 'json',
        success: function (obj) {
            if (obj.success == 1) {
                $.each(obj.items, function(item_id, item_name) {
                    text += '<option value="'+ item_id +'">'+ item_name +'</option>'
                });
            }
            $('#' + district_tag).html(text);
            $('#' + district_tag).trigger('change');
        },
        error: function (e) {
            $('#' + district_tag).html(text);
            $('#' + district_tag).trigger('change');
        }
    });
}
function changeWard(district_id){
    let text = '<option value="0">Phường / Xã</option>';
    if (district_id == 0) {
        $('#ward').html(text);
        $('#ward').trigger('change');

        return false;
    }

    $.ajax({
        url: base_url + "/ward/" + district_id,
        type: "GET",
        async: true,
        dataType: 'json',
        success: function (obj) {
            if (obj.success == 1) {
                $.each(obj.items, function(item_id, item_name) {
                    text += '<option value="'+ item_id +'">'+ item_name +'</option>'
                });
            }
            $('#ward').html(text);
            $('#ward').trigger('change');
        },
        error: function (e) {
            $('#ward').html(text);
            $('#ward').trigger('change');
        }
    });
}
function enableButtion(id) {
    let btn_text = '';
    switch (id) {
        case 'login_btn':
            btn_text = 'Đăng nhập';
            break;
        case 'faq_btn':
        case 'forgot_password_btn':
        case 'rspw_btn':
            btn_text = 'Gửi';
            break;
        default:
            btn_text = 'Đăng ký';
            break;
    }
    $('#' + id).attr('disabled', false);
    $('#' + id).html(btn_text);
}
function disableButtion(id) {
    $('.input-error').html('');
    $('.common-message').html('').hide();
    $('#' + id).attr('disabled', true);
    $('#' + id).html('<i class="fa fa-spinner fa-spin fa-fw"></i> Vui lòng chờ ...');
}
function numberFormat(nStr) {
    if (!nStr) {
        return 0;
    }
    nStr += '';
    x = nStr.split('.');
    x1 = x[0];
    x2 = x.length > 1 ? '.' + x[1] : '';
    var rgx = /(\d+)(\d{3})/;
    while (rgx.test(x1))
        x1 = x1.replace(rgx, '$1' + '.' + '$2');
    return x1 + x2 + '₫';
}
function formatRepoSearch (repo) {
    if (repo.loading) {
        return repo.text;
    }

    let price_promotion = !validate.isEmpty(repo.price_promotion) ? parseInt(repo.price_promotion) : 0;

    let text = '<a href="'+ repo.link +'">';
    text += '<div class="item-img">';
    text += '<img src="'+ repo.picture +'" alt="'+ repo.title +'" />';
    text += '</div>';
    text += '<div class="item-info">';
    text += '<h3>'+ repo.title +'</h3>';
    if (price_promotion > 0) {
        text += '<strong class="price-old">' + repo.price_text + '</strong>';
        text += '<strong class="price">' + repo.price_promotion_text + '</strong>';
    } else {
        text += '<strong class="price">' + repo.price_text + '</strong>';
    }
    text += '</div>';
    text += '</a>';

    return $(text);
}
function formatRepoSelectionSearch (repo) {
    return repo.title ? repo.title : 'Bạn tìm gì...';
}
$('.header-search-select2').select2({
    ajax: {
        url: base_url + "/product/search-compare",
        dataType: 'json',
        delay: 250,
        data: function (params) {
            return {
                keyword: params.term, // search term
                page: params.page
            };
        },
        processResults: function (data, params) {
            params.page = params.page || 1;
            return {
                results: data.items,
                pagination: {
                    more: data.more
                }
            };
        },
        cache: true
    },
    theme: 'bootstrap4',
    dropdownCssClass: isMobile() ? 'header-search-select2-result hsms2r-mobile' : 'header-search-select2-result',
    placeholder: 'Bạn tìm gì...',
    minimumInputLength: 3,
    templateResult: formatRepoSearch,
    templateSelection: formatRepoSelectionSearch,
    language: "vi"
});
$('.header-search-select2').on('select2:select', function (e) {
    let e_data = e.params.data;
    window.location.href = e_data.link;
});
function goToTag(tagId, type) {
    if (type == 2) {
        toggleProductArticle('show');
    }
    $('html, body').animate({scrollTop: $("#" + tagId).offset().top}, 2000);
}
function toggleLoading(action) {
    if (action == 'loading') {
        $('#page-loading').show();
    } else {
        $('#page-loading').hide();
    }
}
$(document).ready(function () {
    // Begin Menu
    $('.main-menu-children').hide(); // Opera Fix
    $('li.main-menu-parent').mouseover(function () {
        $(this).find('.main-menu-children:first').show();
    }).mouseout(function () {
        $(this).find('.main-menu-children:first').hide();
    });
    $('.menu-top-item-ul').hide(); // Opera Fix
    $('.menu-top-item').mouseover(function () {
        $(this).find('.menu-top-item-ul:first').show();
    }).mouseout(function () {
        $(this).find('.menu-top-item-ul:first').hide();
    });
    // End Menu

    // Begin Common
    isMobile() ? InitCarousel() : InitOwlCarousel();
    $('.basic-select2').select2({
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        allowClear: Boolean($(this).data('allow-clear')),
        closeOnSelect: !$(this).attr('multiple')
    });
    if (!isMobile()) {
        $("#box-filter .box-filter .filter-item").each(function() {
            if ($(this).offset().left > 700) {
                let filter_show = $(this).find('.filter-show');
                filter_show.addClass('filter-show--right');
            }
        });
    }
    // End Common

    // Begin Auth
    $('#register_btn').on('click', function() {
        disableButtion('register_btn');

        // Validation
        let values = {
            name: $('#register_name').val(),
            phone: $('#register_phone').val(),
            email: $('#register_email').val(),
            password: $('#register_password').val(),
            password_confirmation: $('#register_password_confirmation').val(),
            '_token': $('#register_token').val()
        };
        let constraints = {
            name: {
                format: {pattern: "[a-zA-ZáàảãạÁÀẢÃẠăắằẳẵặĂẮẰẲẴẶậấầẩẫậÂẤẦẨẪẬéèẻẽẹÉÈẺẼẸêếềểễệÊẾỀỂỄỆíìỉĩịÍÌỈĨỊóòỏõọÓÒỎÕỌơớờởỡợƠỚỜỞỠỢúùủũụÚÙỦŨỤưứừửữựƯỨỪỬỮỰýỳỷỹỵÝỲỶỸỴđĐ ]+", flags: "i", message: "Họ tên chỉ được chứa các ký tự từ A-Z."},
                length: {minimum:2, maximum: 255, message: "Họ tên phải có từ 2 đến 255 ký tự."}
            },
            phone: {
                format: {pattern: "[0-9]+", flags: "i", message: "Số điện thoại chỉ được chứa các ký tự từ 0-9. "},
                length: {minimum:10, maximum: 11, message: "Số điện thoại phải có từ 10 đến 11 ký tự."}
            },
            email: {email: {message: "Email không chính xác. "}},
            password: {length: {minimum: 8, message: "Mật khẩu phải có ít nhất 8 ký tự."}},
            password_confirmation: {
                presence: {allowEmpty: false, message: "Vui lòng nhập Xác nhận mật khẩu. "},
                equality: {attribute: "password", message: "Xác nhận mật khẩu phải trùng với mật khẩu."},
            }
        };
        let errors = validate(values, constraints, {fullMessages: false});
        if (typeof errors !== 'undefined') {
            $.each(errors, function( e_key, e_value ) {
                $('#register_'+ e_key +'_error').html(e_value);
            });
            enableButtion('register_btn');
            return false;
        } else {
            // Call Ajax
            $.ajax({
                url: base_url + "/register",
                type: "POST",
                data: values,
                async: true,
                dataType: 'json',
                success: function (obj) {
                    if (obj.success == 1) {
                        $('#register_common_success').html(obj.message).show();
                        $('#registerModal .form-control').val('');
                        enableButtion('register_btn');

                        //close register modal
                        setTimeout(function(){
                            $('#registerModal').modal('toggle');
                            $('#register_common_success').html('').hide();
                        }, 2000);

                        //open login modal
                        $('#loginModal').modal('toggle');
                        return true;
                    } else {
                        $.each(obj.errors, function( e_key, e_value ) {
                            $('#register_'+ e_key +'_error').html(e_value);
                        });
                        enableButtion('register_btn');
                        return false;
                    }
                },
                error: function (e) {
                    $('#register_common_error').html('Có lỗi xảy ra. Vui lòng thử lại').show();
                    enableButtion('register_btn');
                    return false;
                }
            });
        }
    });
    $('#login_btn').on('click', function() {
        disableButtion('login_btn');

        // Validation
        var values = {
            email: $('#login_email').val(),
            password: $('#login_password').val(),
            '_token': $('#login_token').val()
        };
        var constraints = {
            email: {
                //email: {message: "Email không chính xác."},
                presence: {allowEmpty: false, message: "Vui lòng nhập Email hoặc số điện thoại"}
            },
            password: {length: {minimum: 8, message: "Mật khẩu phải có ít nhất 8 ký tự."}}
        };
        var errors = validate(values, constraints, {fullMessages: false});
        if (typeof errors !== 'undefined') {
            $.each(errors, function( e_key, e_value ) {
                $('#login_'+ e_key +'_error').html(e_value);
            });
            enableButtion('login_btn');
            return false;
        } else {
            // Call Ajax
            $.ajax({
                url: base_url + "/login",
                type: "POST",
                data: values,
                async: true,
                dataType: 'json',
                success: function (obj) {
                    if (obj.success == 1) {
                        $('#login_common_success').html(obj.message).show();
                        $('#loginModal .form-control').val('');
                        enableButtion('login_btn');
                        setTimeout(function(){
                            if (window.location.pathname == '/dat-lai-mat-khau') {
                                window.location.href = base_url;
                            } else {
                                location.reload();
                            }
                        }, 500);
                        return true;
                    } else {
                        $.each(obj.errors, function( e_key, e_value ) {
                            $('#login_'+ e_key +'_error').html(e_value);
                            if (e_key == 'common') {
                                $('#login_'+ e_key +'_error').show();
                            }
                        });
                        enableButtion('login_btn');
                        return false;
                    }
                },
                error: function (e) {
                    $('#register_common_error').html('Có lỗi xảy ra. Vui lòng thử lại').show();
                    enableButtion('login_btn');
                    return false;
                }
            });
        }
    });
    $('#forgot_password_btn').on('click', function() {
        disableButtion('forgot_password_btn');

        // Validation
        let values = {
            email: $('#forgot_password_email').val(),
            '_token': $('#forgot_password_token').val()
        };
        let constraints = {
            email: {email: {message: "Email không chính xác. "}}
        };
        let errors = validate(values, constraints, {fullMessages: false});

        if (typeof errors !== 'undefined') {
            $.each(errors, function( e_key, e_value ) {
                $('#forgot_password_'+ e_key +'_error').html(e_value);
            });
            enableButtion('forgot_password_btn');
            return false;
        } else {
            // Call Ajax
            $.ajax({
                url: base_url + "/forgot-password",
                type: "POST",
                data: values,
                async: true,
                dataType: 'json',
                success: function (obj) {
                    if (obj.success == 1) {
                        $('#forgot_password_common_success').html(obj.message).show();
                        $('#forgotPasswordModal .form-control').val('');
                        enableButtion('forgot_password_btn');
                        return true;
                    } else {
                        $.each(obj.errors, function( e_key, e_value ) {
                            $('#forgot_password_'+ e_key +'_error').html(e_value);
                        });
                        enableButtion('forgot_password_btn');
                        return false;
                    }
                },
                error: function (e) {
                    $('#forgot_password_common_error').html('Có lỗi xảy ra. Vui lòng thử lại').show();
                    enableButtion('forgot_password_btn');
                    return false;
                }
            });
        }
    });
    $('#rspw_btn').on('click', function() {
        disableButtion('rspw_btn');

        // Validation
        var values = {
            password: $('#rspw_password').val(),
            password_confirmation: $('#rspw_password_confirmation').val(),
            token: $('#rspw_token').val(),
            '_token': $('#rspw__token').val()
        };
        var constraints = {
            password: {length: {minimum: 8, message: "Mật khẩu phải có ít nhất 8 ký tự."}},
            password_confirmation: {
                presence: {allowEmpty: false, message: "Vui lòng nhập Xác nhận mật khẩu"},
                equality: {attribute: "password", message: "Xác nhận mật khẩu phải trùng với mật khẩu."},
            }
        };
        var errors = validate(values, constraints, {fullMessages: false});
        if (typeof errors !== 'undefined') {
            $.each(errors, function( e_key, e_value ) {
                $('#rspw_'+ e_key +'_error').html(e_value);
            });
            enableButtion('rspw_btn');
            return false;
        } else {
            // Call Ajax
            $.ajax({
                url: base_url + "/send-reset-password",
                type: "POST",
                data: values,
                async: true,
                dataType: 'json',
                success: function (obj) {
                    if (obj.success == 1) {
                        $('#rspw_common_success').html(obj.message).show();
                        $('.pfp-content .form-control').val('');
                        enableButtion('rspw_btn');
                        return true;
                    } else {
                        $.each(obj.errors, function( e_key, e_value ) {
                            if (e_key == 'token') {
                                $('#rspw_common_error').html('Có lỗi xảy ra. Vui lòng thử lại!').show();
                            } else {
                                if (e_key == 'common') {
                                    $('#rspw_'+ e_key +'_error').html(e_value).show();
                                } else {
                                    $('#rspw_'+ e_key +'_error').html(e_value);
                                }
                            }
                        });
                        enableButtion('rspw_btn');
                        return false;
                    }
                },
                error: function (e) {
                    $('#register_common_error').html('Có lỗi xảy ra. Vui lòng thử lại').show();
                    enableButtion('rspw_btn');
                    return false;
                }
            });
        }
    });
    $('#btn-register-login').on('click', function(){
        $('#registerModal').modal('hide');
        $('#loginModal').modal('show');
        if (isMobile()) {
            $('.btn-closemenu').trigger('click');
        }
    });
    $('#btn-login-register').on('click', function(){
        $('#loginModal').modal('hide');
        $('#registerModal').modal('show');
        if (isMobile()) {
            $('.btn-closemenu').trigger('click');
        }
    });
    $('#btn-forgot-password').on('click', function(){
        $('#loginModal').modal('hide');
        $('#forgotPasswordModal').modal('show');
        if (isMobile()) {
            $('.btn-closemenu').trigger('click');
        }
    });
    $('#forgotPasswordModal').on('hidden.bs.modal', function (e) {
        $('#forgot_password_common_error').html('').hide();
        $('#forgot_password_common_success').html('').hide();
        $('#forgot_password_email').val('');
        $('#forgot_password_email_error').html();

    })
    // End Auth

    // Begin Faqs
    $('#faq_btn').on('click', function() {
        disableButtion('faq_btn');

        // Validation
        var values = {
            question: $('#faq_question').val(),
            category_id: $('#faq_category_id').val(),
            '_token': $('#faq_token').val()
        };
        var constraints = {
            category_id: {presence: {message: "Vui lòng chọn chủ đề"}},
            question: {length: {minimum: 10, maximum: 255, message: "Câu hỏi phải có ít nhất 10 ký tự và nhiều nhất 255 ký tự."}}
        };
        var errors = validate(values, constraints, {fullMessages: false});
        if (typeof errors !== 'undefined') {
            $.each(errors, function( e_key, e_value ) {
                $('#faq_'+ e_key +'_error').html(e_value);
            });
            enableButtion('faq_btn');
            return false;
        } else {
            // Call Ajax
            $.ajax({
                url: base_url + "/faq/ask-question",
                type: "POST",
                data: values,
                async: true,
                dataType: 'json',
                success: function (obj) {
                    if (obj.success == 1) {
                        $('#faq_common_success').html('Gửi câu hỏi thành công. Chúng tôi sẽ trả lời bạn trong thời gian sớm nhất. Xin chân thành cảm ơn!').show();
                        $('#faqModal .form-control').val('');
                        enableButtion('faq_btn');
                        setTimeout(function(){$('#faqModal').modal('hide');}, 5000);
                        return true;
                    } else {
                        $('#faq_common_error').html('Có lỗi xảy ra. Vui lòng thử lại').show();
                        if (obj.errors) {
                            $.each(obj.errors, function( e_key, e_value ) {
                                $('#faq_'+ e_key +'_error').html(e_value);
                            });
                        }
                        enableButtion('faq_btn');
                        return false;
                    }
                },
                error: function (e) {
                    $('#faq_common_error').html('Có lỗi xảy ra. Vui lòng thử lại').show();
                    enableButtion('faq_btn');
                    return false;
                }
            });
        }
    });
    // End Faqs

    // Mobile
    $('.open-menu').on('click', function() {
        $('.show-menu').addClass('active');
    });
    $('.btn-closemenu').on('click', function() {
        $('.show-menu').removeClass('active');
    });
    // End mobile

    $(document).on('click', '.news-toc h2', function(e) {
        var $toc = $(this).closest('.news-toc');
        var $toggle = $toc.find('.toggle-anchor');
        var $box = $toc.find('#box-toc-anchor');
        if ($box.is(':visible')) {
            $box.slideUp(200);
            $toggle.removeClass('open');
        } else {
            $box.slideDown(200);
            $toggle.addClass('open');
        }
    });

    // Begin Header Search
    // $('#hs-keyword').on('focus', function() {});
    $('#hs-keyword').on('keypress', function(e) {
        if (e.which == 13) {
            $('#hs-form').submit();
            return false;
        }
    });
    let search_timer;
    $('#hs-keyword').on('keyup', function(e) {
        let keyword = $(this).val();
        if (keyword.length > 1) {
            if (search_timer){
                clearTimeout(search_timer);
            }
            console.log('hs-keyword keyword', keyword);
            search_timer = setTimeout(function(){
                $.ajax({
                    url: base_url + "/tim-kiem-nhanh",
                    type: "POST",
                    data: {keyword: keyword},
                    async: true,
                    dataType: 'json',
                    success: function (obj) {
                        if (obj.success == 1) {
                            let text_categories = '';
                            if (!validate.isEmpty(obj.categories)) {
                                text_categories += '<div class="hs-result-categories">';
                                text_categories += '<h3>Có phải bạn muốn tìm</h3>';
                                text_categories += '<div class="hsrc-items">';
                                $.each(obj.categories, function(key, category) {
                                    let category_link = base_url + '/tim-kiem?keyword='+ keyword + '&s_cat_ids%5B0%5D=' + category.id;
                                    text_categories += '<a class="hsrc-item" href="'+ category_link +'">'+ category.title +'</a>';
                                });
                                text_categories += '</div>';
                                text_categories += '</div>';
                            }

                            let text_product = '';
                            if (!validate.isEmpty(obj.products)) {
                                text_product += '<div class="hs-result-products">';
                                text_product += '<h3>Sản phẩm gợi ý</h3>';
                                $.each(obj.products, function(key, product) {
                                    text_product += '<a class="hsrp-item" href="'+ product.link +'">';
                                    text_product += '<img src="'+ product.picture +'" alt="'+ product.title +'" />';
                                    text_product += '<div class="hsrpi-info">';
                                    text_product += '<div class="hsrpi-title">'+ product.title +'</div>';
                                    text_product += '<div class="hsrpi-price">';
                                    if (obj.hide_price == obj.hide_price_active) {
                                        text_product += '<strong class="price">Liên hệ</strong>';
                                    } else {
                                        if (product.price_promotion > 0) {
                                            text_product += '<strong class="price">' + product.price_promotion_text + '</strong>';
                                            text_product += '<strong class="price-old">' + product.price_text + '</strong>';
                                        } else {
                                            text_product += '<strong class="price">' + product.price_text + '</strong>';
                                        }
                                    }
                                    text_product += '</div>';
                                    text_product += '</div>';
                                    text_product += '</a>';
                                });
                                text_product += '</div>';
                            }

                            let text = '';
                            if (validate.isEmpty(text_categories) && validate.isEmpty(text_product)) {
                                text = '<div class="hs-result-no">Rất tiếc. Chúng tôi không tìm thấy sản phẩm nào phù hợp với yêu cầu của bạn!</div>';
                            } else {
                                text = text_categories + text_product;
                            }
                            $('#hs-result').html(text);
                            $('#hs-button-close').show();
                            $('#hs-result').show();

                            return true;
                        } else {
                            return false;
                        }
                    },
                    error: function (e) {
                        return false;
                    }
                });
            }, 500);
        }
    });
    $('#hs-button-close').on('click', function() {
        $('#hs-button-close').hide();
        $('#hs-result').hide();
    });
    $('.psc-items-news .psc-item-news').on('click', function () {
        if ($(this).hasClass('active')) {
            $(this).removeClass('active');
        } else {
            $(this).addClass('active');
        }
        $('#page').val(1);
        setTimeout(function(){
            $('#see-more-items').trigger('click');
        }, 500);
    })
    // Car Lighting Compatibility Finder Logic
    var carLightingData = {
        'toyota': [
            { id: 'vios', name: 'Vios (2018 - 2024)', socket: 'Bi LED 3.0 inch / Chân H4', best_light: 'Bi LED X-Light V20 Ultra / F+ Pro', link: '/den-bi-led-x-light-v20-ultra-2023' },
            { id: 'cross', name: 'Corolla Cross (2020 - 2024)', socket: 'Bi Laser 3.0 inch / Bi Gầm 3.0 inch', best_light: 'Bi Laser X-Light V30L Ultra / Bi Gầm F10 2.0', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'fortuner', name: 'Fortuner (2017 - 2024)', socket: 'Bi LED 3.0 inch + Bi Gầm F10', best_light: 'Bi LED X-Light Quantum X / Bi Gầm F10', link: '/den-bi-led-x-light-v30-ultra' },
            { id: 'innova', name: 'Innova (2016 - 2023)', socket: 'Bi LED 3.0 inch / Chân H4', best_light: 'Bi LED X-Light V20 9+3 / Bi Gầm F10', link: '/den-bi-led-x-light-v20-ultra-2023' }
        ],
        'hyundai': [
            { id: 'accent', name: 'Accent (2018 - 2024)', socket: 'Bi LED 3.0 inch / Chân HB3', best_light: 'Bi LED X-Light V20 Ultra / Bi Gầm F10 2.0', link: '/den-bi-led-x-light-v20-ultra-2023' },
            { id: 'tucson', name: 'Tucson (2016 - 2024)', socket: 'Bi LED Module F+ / Bi Laser 3.0', best_light: 'Module Bi LED X-Light F+ Pro / V30L Ultra', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'santafe', name: 'SantaFe (2019 - 2024)', socket: 'Bi Laser 3.0 inch / Module F+', best_light: 'Bi Laser X-Light V30L Ultra / Quantum X', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'creta', name: 'Creta (2022 - 2024)', socket: 'Bi LED Module 1.8 inch / Bi Gầm F10', best_light: 'Module Bi LED X-Light F+ Pro 1.8 inch', link: '/den-bi-led-x-light-v20-ultra-2023' }
        ],
        'ford': [
            { id: 'ranger', name: 'Ranger / Raptor (2018 - 2024)', socket: 'Bi Laser 3.0 inch + Bi Gầm F10', best_light: 'Bi Laser X-Light V30L Ultra / Bi Gầm F10 Pro', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'everest', name: 'Everest (2018 - 2024)', socket: 'Bi Laser 3.0 inch / Module F+', best_light: 'Bi Laser X-Light V30L Ultra / Quantum X', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'territory', name: 'Territory (2022 - 2024)', socket: 'Bi LED Module 1.8 inch / Bi Gầm', best_light: 'Module Bi LED X-Light F+ Ultra', link: '/den-bi-led-x-light-v20-ultra-2023' }
        ],
        'kia': [
            { id: 'seltos', name: 'Seltos (2020 - 2024)', socket: 'Bi LED 3.0 inch / Bi Gầm F10', best_light: 'Bi LED X-Light V20 Ultra / Quantum X', link: '/den-bi-led-x-light-v20-ultra-2023' },
            { id: 'carnival', name: 'Carnival (2021 - 2024)', socket: 'Module Bi Laser F+ Ultra / V30L', best_light: 'Module Bi Laser X-Light F+ Ultra 1.8', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'k3', name: 'K3 / Cerato (2019 - 2024)', socket: 'Bi LED 3.0 inch / Chân 9005', best_light: 'Bi LED X-Light V20 9+3 / V30 Ultra', link: '/den-bi-led-x-light-v30-ultra' }
        ],
        'honda': [
            { id: 'city', name: 'City (2017 - 2024)', socket: 'Bi LED 3.0 inch / Bi Gầm F10', best_light: 'Bi LED X-Light V20 Ultra / Bi Gầm F10 2.0', link: '/den-bi-led-x-light-v20-ultra-2023' },
            { id: 'crv', name: 'CR-V (2018 - 2024)', socket: 'Bi Laser 3.0 inch / Bi Gầm F10', best_light: 'Bi Laser X-Light V30L Ultra / Quantum X', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'civic', name: 'Civic (2017 - 2024)', socket: 'Bi LED 3.0 inch / Bi Gầm F10', best_light: 'Bi LED X-Light V30 Ultra / F10', link: '/den-bi-led-x-light-v30-ultra' }
        ],
        'mazda': [
            { id: 'mazda3', name: 'Mazda 3 (2015 - 2024)', socket: 'Bi LED 3.0 inch / Chân H11', best_light: 'Bi LED X-Light V20 Ultra / V30 Ultra', link: '/den-bi-led-x-light-v20-ultra-2023' },
            { id: 'cx5', name: 'CX-5 (2018 - 2024)', socket: 'Bi Laser 3.0 inch / Bi Gầm F10', best_light: 'Bi Laser X-Light V30L Ultra / Bi Gầm F10', link: '/bi-laser-x-light-v30l-ultra' }
        ],
        'vinfast': [
            { id: 'fadil', name: 'Fadil (2019 - 2023)', socket: 'Bi LED 3.0 inch / Chân H4', best_light: 'Bi LED X-Light V20 Ultra / Bi Gầm F10', link: '/den-bi-led-x-light-v20-ultra-2023' },
            { id: 'lux', name: 'Lux A2.0 / Lux SA2.0', socket: 'Module Bi LED 1.8 inch / Bi Gầm', best_light: 'Module Bi Laser X-Light F+ Ultra 1.8', link: '/bi-laser-x-light-v30l-ultra' },
            { id: 'vf8', name: 'VF8 / VF9', socket: 'Bi Laser 3.0 inch / Bi Gầm F10', best_light: 'Bi Laser X-Light V30L Ultra 2024', link: '/bi-laser-x-light-v30l-ultra' }
        ],
        'mitsubishi': [
            { id: 'xpander', name: 'Xpander (2018 - 2024)', socket: 'Bi LED 3.0 inch / Bi Gầm F10', best_light: 'Bi LED X-Light V20 Ultra / Bi Gầm F10', link: '/den-bi-led-x-light-v20-ultra-2023' },
            { id: 'outlander', name: 'Outlander (2018 - 2024)', socket: 'Bi LED 3.0 inch / Bi Gầm', best_light: 'Bi Laser X-Light V30L Ultra / V20 Ultra', link: '/bi-laser-x-light-v30l-ultra' }
        ]
    };

    function handleCarBrandChange(brandVal, modelSelectorId) {
        var $modelSelect = $(modelSelectorId);
        $modelSelect.empty();
        if (brandVal && carLightingData[brandVal]) {
            $modelSelect.append('<option value="">-- Chọn Dòng xe & Năm --</option>');
            $.each(carLightingData[brandVal], function(i, item) {
                $modelSelect.append('<option value="' + item.id + '">' + item.name + '</option>');
            });
            $modelSelect.prop('disabled', false);
        } else {
            $modelSelect.append('<option value="">-- Chọn Dòng xe --</option>').prop('disabled', true);
        }
    }

    $('#car-brand-select').on('change', function() {
        handleCarBrandChange($(this).val(), '#car-model-select');
        $('#car-lighting-result').hide();
    });

    $('#car-brand-select-mobile').on('change', function() {
        handleCarBrandChange($(this).val(), '#car-model-select-mobile');
        $('#car-lighting-result-mobile').hide();
    });

    function renderCarLightingResult(brandVal, modelVal, resultContainerId) {
        var $container = $(resultContainerId);
        if (!brandVal || !modelVal || !carLightingData[brandVal]) {
            alert('Vui lòng chọn cả Hãng xe và Dòng xe!');
            return;
        }
        var selectedItem = carLightingData[brandVal].find(function(m) { return m.id === modelVal; });
        if (selectedItem) {
            var html = '<div class="alert alert-success bg-light border-danger text-dark mb-0 p-3 rounded">' +
                '<div class="row align-items-center">' +
                '<div class="col-md-8 mb-2 mb-md-0">' +
                '<h5 class="font-weight-bold text-danger mb-1"><i class="fas fa-check-circle text-success mr-1"></i> Xe: ' + selectedItem.name + '</h5>' +
                '<p class="mb-1"><strong>Chuẩn chân / kích thước:</strong> <span class="badge badge-info">' + selectedItem.socket + '</span></p>' +
                '<p class="mb-0"><strong>Dòng bi X-Light nâng cấp tốt nhất:</strong> <span class="text-danger font-weight-bold">' + selectedItem.best_light + '</span></p>' +
                '</div>' +
                '<div class="col-md-4 text-md-right">' +
                '<a href="' + selectedItem.link + '" class="btn btn-danger font-weight-bold btn-sm mr-1"><i class="fas fa-eye mr-1"></i> Xem Bi Đèn</a>' +
                '<a href="tel:0365365365" class="btn btn-outline-danger font-weight-bold btn-sm"><i class="fas fa-phone-alt mr-1"></i> Tư Vấn</a>' +
                '</div>' +
                '</div>' +
                '</div>';
            $container.html(html).slideDown(300);
        }
    }

    $('#btn-find-car-lighting').on('click', function() {
        renderCarLightingResult($('#car-brand-select').val(), $('#car-model-select').val(), '#car-lighting-result');
    });

    $('#btn-find-car-lighting-mobile').on('click', function() {
        renderCarLightingResult($('#car-brand-select-mobile').val(), $('#car-model-select-mobile').val(), '#car-lighting-result-mobile');
    });
});
$(document).keypress(function(e) {
    if ($("#loginModal").hasClass('show') && (e.keycode == 13 || e.which == 13)) {
        $('#login_btn').trigger('click');
    }
});
