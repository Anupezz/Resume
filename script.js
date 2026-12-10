$(function () {
  // highlight the current page in the navbar
  var page = location.pathname.split('/').pop() || 'index.html';
  $('nav a[href="' + page + '"]').addClass('active');

  // animate skill bars
  $('.bar span').each(function () {
    $(this).animate({ width: $(this).data('level') + '%' }, 900);
  });

  // click a section heading to collapse/expand it
  $('h2').css('cursor', 'pointer').attr('title', 'Click to collapse').on('click', function () {
    $(this).nextAll().slideToggle(200);
  });
});
