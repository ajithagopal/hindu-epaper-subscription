
$(document).ready(function(){   
    $(".toggle-btn").click(function(){  
       $( this ).toggleClass("off");
    });
   
    $(".navs .menu-btn").click(function(){  
        $(this).toggleClass("open")
        $(".myaccount-menus").toggleClass("open");
    });
    $(".left-panel .paper-section-list li label").click(function(){  
        if($(this).hasClass("open")){
            $(this).removeClass("open")
            $(this).next(".pages").slideUp();
        }
        else{
            $(".left-panel .paper-section-list li label").removeClass("open");
            $(".left-panel .paper-section-list li .pages").slideUp();
            $(this).addClass("open")
            $(this).next(".pages").slideDown();
        }
    });
    
    $(".left-panel .article-section-list li label").click(function(){  
        if($(this).hasClass("open")){
            $(this).removeClass("open")
            $(this).next(".article-lists").slideUp();
        }
        else{
            $(".article-section-list li label").removeClass("open");
            $(".article-section-list li .article-lists").slideUp();
            $(this).addClass("open")
            $(this).next(".article-lists").slideDown();
        }
    });
    $(".viewport #paper-view").show();
    $currentActive = $(".tool-bar .tool-list li .btn.active")

    function getCurrentActive(){
        $currentActive = $(".tool-bar .tool-list li .btn.active")
    }
    function updateView(pannel, viewport){
        $(".left-panel > * ").hide();
        if(pannel != ""){
            $(".left-panel #"+pannel).show();
        }
        if(viewport != ""){
            $(".viewport #"+viewport).show()
        }
        $(".bottom-list-view-box").removeClass("open");
    }
    function changeToolBtn($this){
        $(".tool-bar .tool-list li .btn").removeClass("active")
        $this.addClass("active");
    }
    function closeArticleView(){
        $(".viewport #paper-view").removeClass("blur-overlay");
        $("#article-view").removeClass("show");
        $temp = $(".tool-bar .tool-list li .default-view-btn")
        changeToolBtn($temp)
        updateView($temp.attr("data-left-panel"), $temp.attr("data-viewport"))
    }
    function showArticleView(){
        $(".viewport #paper-view").addClass("blur-overlay");
        $("#article-view").addClass("show");
    }
    function closeAllViews(){
        $(".bottom-list-view-box").removeClass("open");
        $('.list-view-box').slideUp()
        $(".list-view-box .print-download-btns").slideUp();
        $('.page-item img').css('opacity', '1');
        closeArticleView()
    }


    $(".default-view-btn").click(function(){ 
        closeAllViews()
        changeToolBtn($(this))
        updateView($(this).attr("data-left-panel"), $(this).attr("data-viewport"))
    });

    $(".list-btn").click(function(){ 
        $('.page-item img').css('opacity', '1');
        changeToolBtn($(this))
        $(".bottom-list-view-box").removeClass("open");
        if($('.list-view-box').css('display') == 'block'){
            if($('.list-view-box .print-download-btns').css('display') == 'block'){
                $(".list-view-box .print-download-btns").slideUp();
            }
            else{
                $(".list-view-box").slideUp();
                $temp = $(".tool-bar .tool-list li .default-view-btn")
                changeToolBtn($temp)
            }
        }
        else{
            $(".list-view-box .print-download-btns").slideUp();
            $(".list-view-box").slideDown();
        }

    });
    $(".download-btn").click(function(){
        closeAllViews() 
        $('.page-item img').click(function() {
            $('.page-item img .selected').css('opacity', '0.5');
        });
        if($(this).hasClass("active")){
            $('.list-view-box').slideUp()
            $(".list-view-box .print-download-btns").slideUp();
            $temp = $(".tool-bar .tool-list li .default-view-btn")
                changeToolBtn($temp)
        }
        else{
            changeToolBtn($(this))
            $(".bottom-list-view-box").removeClass("open");
            if($('.list-view-box').css('display') == 'block'){
                $(".list-view-box .print-download-btns").slideDown();
            }
            else{
                $(".list-view-box .print-download-btns").show();
                $(".list-view-box").slideDown();
            }
        }
    });

    $(".article-btn").click(function(){
        if($(this).hasClass("active")){
            closeArticleView();
            $temp = $(".tool-bar .tool-list li .default-view-btn")
            changeToolBtn($temp)
        } 
        else{
            closeAllViews()
            changeToolBtn($(this))
            showArticleView()
            updateView($(this).attr("data-left-panel"), $(this).attr("data-viewport"))
        }
    });
 
    $(".list-view-box .close-btn").click(function(){ 
        $(".list-view-box").slideUp();
        $(".bottom-list-view-box").removeClass("open");
        closeArticleView();
    });
    
    $(".scrubble-btn").click(function(){ 
        if($(this).hasClass("active")){
            $(this).removeClass("active")
            $(".bottom-list-view-box").removeClass("open");
            updateView($currentActive.attr("data-left-panel"), $currentActive.attr("data-viewport"))
            closeAllViews()
        }
        else{
            getCurrentActive();
            changeToolBtn($(this))
            updateView($(this).attr("data-left-panel"), $(this).attr("data-viewport"))
            $(".list-view-box").slideUp();
            $(".bottom-list-view-box").addClass("open");
        }
    });

    $(".article .share-btn").click(function(){ 
        $(this).next(".share-list").slideToggle();
    });
    $(".article .book-mark-btn").click(function(){
        if($(this).hasClass("bookmarked")){
            $(".delete-tool-tip").show();
            return false;
        }
        $(this).toggleClass("bookmarked");
    });
    $(".delete-tool-tip .delete").click(function(){ 
        $(".article .book-mark-btn").toggleClass("bookmarked");
        $( this ).parent('.delete-tool-tip').fadeToggle();
    });
    $(".delete-tool-tip .cancel").click(function(){ 
       $( this ).parent('.delete-tool-tip').fadeToggle();
    });
    $(".article .audio-btn").click(function(){ 
        $(this).toggleClass("playing");
    });
    $(".article .image-view-btn").click(function(){
        $(".article .text-view-btn").removeClass("active");
        $(this).addClass("active");
        $("#paper-clip").show();
        $("#text-clip").hide();
    });
    $(".article .text-view-btn").click(function(){
        $(".article .image-view-btn").removeClass("active");
        $(this).addClass("active"); 
        $("#paper-clip").hide();
        $("#text-clip").show();
    });
    
    $(".article .close-btn").click(function(){ 
        $(".main.btn.nav-arrow").show();
        // $("#article-view").toggleClass("show");
        // $(".viewport #paper-view").removeClass("blur-overlay");
        closeArticleView()
    });
    $(".viewport .paper .place-holder img").click(function(){ 
        if($(".bottom-list-view-box").hasClass("open")){
            $(".scrubble-btn").removeClass("active")
            $(".bottom-list-view-box").removeClass("open");
            updateView($currentActive.attr("data-left-panel"), $currentActive.attr("data-viewport"))
            closeAllViews()
            $("#text-clip").show();
        }
        else{
            $(".main.btn.nav-arrow").hide();
            showArticleView()
        }
    });
    $(".light-box .close-btn").click(function(){ 
        $(".light-box").removeClass("active");
        $("body").removeClass("stop-scroll")

    });
   
    $(".article-picture .expand-img").after().click(function(){ 
        $(".light-box").addClass("active");
        $("body").addClass("stop-scroll")
    });
    
    $(".viewport .right").click(function(){ 
        $(".article-view .show").hide();
    });

    $(".tools-menu-btn").click(function(){ 
        $(this).toggleClass("open");
        $(this).next(".tool-list").slideToggle()
    });


    if($( window ).width() < 570){
        $(".list-view-box .paper-section-list li label").click(function(){  
            if($(this).hasClass("open")){
                $(this).removeClass("open")
                $(this).next(".pages").slideUp();
            }
            else{
                $(".list-view-box .paper-section-list li label").removeClass("open");
                $(".list-view-box .paper-section-list li .pages").slideUp();
                $(this).addClass("open")
                $(this).next(".pages").slideDown();
            }
        });
    }
    
     
});

$(document).mouseup(function(e) {
    var drop_down_list = $(".drop-down-list");
    var myAccountMenu = $(".myaccount-menus, .navs .menu-btn");
    var share = $(".article-view .article .controls-header .share-list, .article .share-btn");
    // var container = $(".delete-tool-tip");
    if (!drop_down_list.is(e.target) && drop_down_list.has(e.target).length === 0) 
    {   
        drop_down_list.slideUp();
    }
    if (!myAccountMenu.is(e.target) && myAccountMenu.has(e.target).length === 0) 
    {   
        if($(".navs .menu-btn").hasClass("open")){
            $(".navs .menu-btn").removeClass("open")
            myAccountMenu.removeClass("open");
        }
    }
    if (!share.is(e.target) && share.has(e.target).length === 0) 
    {   
        $(".article-view .article .controls-header .share-list").slideUp();
    }
    var bookmarkToolTip = $(".delete-tool-tip");
    if (!bookmarkToolTip.is(e.target) && bookmarkToolTip.has(e.target).length === 0) 
    {   
        bookmarkToolTip.hide();
    }
    
    var mobTools = $(".tools-menu .tool-list, .tools-menu .tools-menu-btn.open");
    if (!mobTools.is(e.target) && mobTools.has(e.target).length === 0) 
    {   
        $(".tools-menu .tool-list").slideUp();
        $(".tools-menu-btn").removeClass("open");
    }
    
});


$(document).ready(function() {
    let currentIndex = 0;
    const $slides = $('.paper-holder');
    const totalSlides = $slides.length;

    function updateSlidePosition() {
        $('.place-holder').css('transform', `translateX(${-currentIndex * 100}%)`);
        $('.main.nav-arrow.left').prop('disabled', currentIndex === 0);
        $('.main.nav-arrow.right').prop('disabled', currentIndex === totalSlides - 1);
    }

    $('.main.nav-arrow.left').click(function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlidePosition();
        }
    });

    $('.main.nav-arrow.right').click(function() {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
            updateSlidePosition();
        }
    });

    updateSlidePosition();


    let currentIndex2 = 0;
    const $slides2 = $('.paper-clip-holder');
    const totalSlides2 = $slides2.length;

    function updateSlidePosition2() {
        $('.paper-clip').css('transform', `translateX(${-currentIndex2 * 100}%)`);
        $('.article-view .nav-arrow.left').prop('disabled', currentIndex2 === 0);
        $('.article-view .nav-arrow.right').prop('disabled', currentIndex2 === totalSlides2 - 1);
    }

    $('.article-view .nav-arrow.left').click(function() {
        if (currentIndex2 > 0) {
            currentIndex2--;
            updateSlidePosition2();
        }
    });

    $('.article-view .nav-arrow.right').click(function() {
        if (currentIndex2 < totalSlides2 - 1) {
            currentIndex2++;
            updateSlidePosition2();
        }
    });

    updateSlidePosition2();

    let currentIndex3 = 0;
    const $slides3 = $('.text-content-holder');
    const totalSlides3 = $slides3.length;

    function updateSlidePosition3() {
        $('.text-content').css('transform', `translateX(${-currentIndex3 * 100}%)`);
        $('.article-view .nav-arrow.left').prop('disabled', currentIndex3 === 0);
        $('.article-view .nav-arrow.right').prop('disabled', currentIndex3 === totalSlides3 - 1);
    }

    $('.article-view .nav-arrow.left').click(function() {
        if (currentIndex3 > 0) {
            currentIndex3--;
            updateSlidePosition3();
        }
    });

    $('.article-view .nav-arrow.right').click(function() {
        if (currentIndex3 < totalSlides3 - 1) {
            currentIndex3++;
            updateSlidePosition3();
        }
    });

    updateSlidePosition3();

    let currentIndex4 = 0;
            const $slides4 = $('.content-image-holder');
            const totalSlides4 = $slides4.length;

            function updateSlidePosition4() {
                $('.content-place-holder').css('transform', `translateX(${-currentIndex4 * 100}%)`);
                $('.nav-arrow.left').prop('disabled', currentIndex4 === 0);
                $('.nav-arrow.right').prop('disabled', currentIndex4 === totalSlides4 - 1);
            }

            $('.nav-arrow.left').click(function() {
                if (currentIndex4 > 0) {
                    currentIndex4--;
                    updateSlidePosition4();
                }
            });

            $('.nav-arrow.right').click(function() {
                if (currentIndex4 < totalSlides4 - 1) {
                    currentIndex4++;
                    updateSlidePosition4();
                }
            });

            updateSlidePosition4();

});

$(document).ready(function() {
    $('.page-item').click(function() {
        $(this).toggleClass('selected');
    });
});

$(document).ready(function() {
    let previouslyOpenedDropdown = null;

    $(".drop-down-item .edition").click(function() {
        if ($(this).hasClass("open")) {
            $(this).removeClass("open");
            $(this).next(".drop-down-list").slideUp();
            previouslyOpenedDropdown = null; 
        } else {
            if (previouslyOpenedDropdown) {
                previouslyOpenedDropdown.removeClass("open");
                previouslyOpenedDropdown.next(".drop-down-list").slideUp();
            }
            $(this).addClass("open");
            $(this).next(".drop-down-list").slideDown();
            previouslyOpenedDropdown = $(this); 
        }
    });

    $(".drop-down-item .drop-down-list .list li").click(function() {
        $(this).siblings().removeClass("active");
        $(this).addClass("active");

        var selectedText = $(this).text();
        $(this).closest(".drop-down-item").find(".edition span").text(selectedText);

        $(this).closest(".drop-down-item").find(".edition").removeClass("open");
        $(this).closest(".drop-down-list").slideUp();

        previouslyOpenedDropdown = null;
    });
});

 $(document).mouseup(function(e) {
        var container = $(".drop-down-item");
        if (!container.is(e.target) && container.has(e.target).length === 0) {
            container.find(".edition").removeClass("open");
            container.find(".drop-down-list").slideUp();
            previouslyOpenedDropdown = null;
        }
            var container = $(".bottom-list-view-box, .viewport .paper .place-holder img");
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                container.removeClass("open");
                $(".scrubble-btn").removeClass("active");
            }
    });


    $(document).ready(function() {
        const $pageList = $('.page-list');
        const $items = $pageList.find('li');
        const totalItems = $items.length;
        const itemWidth = $items.outerWidth(true);
        let currentIndex = 0;
    
        function updateNavigation() {
            $('.bottom-pages-left').prop('disabled', currentIndex === 0);
            $('.bottom-pages-right').prop('disabled', currentIndex === totalItems - 1);
        }
    
        function scrollToIndex(index) {
            const offset = -index * itemWidth;
            $pageList.css('transform', `translateX(${offset}px)`);
            updateNavigation();
        }
    
        $('.bottom-pages-right').click(function() {
            if (currentIndex < totalItems - 1) {
                currentIndex++;
                scrollToIndex(currentIndex);
            }
        });
    
        $('.bottom-pages-left').click(function() {
            if (currentIndex > 0) {
                currentIndex--;
                scrollToIndex(currentIndex);
            }
        });
    
        $items.click(function() {
            $items.removeClass('selected').css('opacity', 0.5);
            $(this).addClass('selected').css('opacity', 1);
        });
    
        updateNavigation();
    });
    