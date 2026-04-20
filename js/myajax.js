// ajax codefor insert data
$(document).ready(function () {
    // ajax code for insert data

    $('#btnadd').click(function (e) {
        e.preventDefault();
        // console.log('btn add clicked')

        let id = $('#stid').val();
        let name = $('#nameid').val();
        let email = $('#emailid').val();
        let password = $('#passwordid').val();

        myData = {
            id: id,
            userName: name,
            userEmail: email,
            userPassword: password

        };

        $.ajax({
            url: 'insert.php',
            method: 'post',
            data: myData,
            success: function (data) {
                // console.log(data);

                $('#msg').html(data)
                   show_Data();
            }
        })

        $('#myform')[0].reset();
        $('#stid').val('');
        $('#nameid').focus();
     
    })


    // ajax code for read data

    function show_Data() {
        let output = '';
        $.ajax({
            url: 'retrive.php',
            method: 'get',
            dataType: 'json',
            success: function (data) {
                // console.log(data);
                x = data;

                for (i = 0; i < x.length; i++) {
                    output += "<tr><td>" + x[i].id + "</td> <td>" + x[i].name + "</td><td>" + x[i].email + "</td> <td>" + x[i].password + "</td> " + "  <td><button id='btnedit' data-sid=" + x[i].id + " class='btn btn-warning'>Edit</button> <button id='btndel' data-sid=" + x[i].id + " class='btn  btn-danger'>Delete</button></td> </tr>"
                }

                $('#tbody').html(output)

            }
        })
    }

    show_Data();



    // Delete data ajax

    $('#tbody').on("click", "#btndel", function () {
        console.log("btndel");

        let id = $(this).attr('data-sid');

        console.log(id);

        let mydata = { id: id };
        let mythis = this;
        $.ajax({
            url: 'delete.php',
            method: 'post',
            data: mydata,
            success: function (data) {

                $('#msg').html(data)
                $(mythis).closest('tr').fadeOut(200)
            }

        });


    })


    // Edit data ajax

    $('#tbody').on("click", "#btnedit", function () {

        let id = $(this).attr('data-sid');

        let mydata = { id: id };

        $.ajax({
            url: 'edit.php',
            method: 'post',
            data: mydata,
            dataType: 'json',
            success: function (data) {

                x = data;
                $('#stid').val(x.id);
                $('#nameid').val(x.name);
                $('#emailid').val(x.email);
                $('#passwordid').val(x.password);

            }
        })

    })



});

function myfun() {

    let output = '';
    let given = $('#mytxt').val();

    let mydata = { name: given };

    $.ajax({
        url: 'search.php',
        method: 'POST',
        data: mydata,
        dataType: 'json',
        success: function (data) {

            let x = data;

            for (let i = 0; i < x.length; i++) {
                output += "<tr>\
                    <td>" + x[i].id + "</td>\
                    <td>" + x[i].name + "</td>\
                    <td>" + x[i].email + "</td>\
                    <td>" + x[i].password + "</td>\
                    <td>\
                        <button class='btn btn-warning btnedit' data-sid='" + x[i].id + "'>Edit</button>\
                        <button class='btn btn-danger btndel' data-sid='" + x[i].id + "'>Delete</button>\
                    </td>\
                </tr>";
            }

            $('#tbody').html(output);

        }
    });
}