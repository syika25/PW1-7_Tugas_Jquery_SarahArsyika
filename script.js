$(document).ready(function(){
  
    $('#hide').click(function(){
        $('#text').hide();
    });
    
    $('#show').click(function(){
        $('#text').show();
    });
    
    $('#toggle').click(function(){
        $('#text').toggle();
    });

    $('#lebar').click(function(){
        $('#box').animate({
            width: '300px',
            height: '300px'
        });
    });
    
    $('#kecil').click(function(){
        $('#box').animate({
            width: '100px',
            height: '100px'
        });
    });

    $('#getText').click(function(){
        alert("Text : " + $('#value').text());
    });
    
    $('#getHtml').click(function(){
        alert("Html : " + $('#value').html());
    });

    $('#btn').click(function(){
  
        var dataSimulasi = "Ini Adalah Data Rahasia Negara ";
        
        $('#ajax-result').text('Memuat data...');
        
        setTimeout(function(){
            $('#ajax-result').text(dataSimulasi);
        }, 1000);
    });

    $('#showPassword').change(function(){
        if ($(this).is(':checked')) {
            $('#password').attr('type', 'text');
            $('#password-display').text($('#password').val());
        } else {
            $('#password').attr('type', 'password');
            $('#password-display').text('*');
        }
    });
    
    $('#password').on('input', function(){
        if ($('#showPassword').is(':checked')) {
            $('#password-display').text($(this).val());
        }
    });

});