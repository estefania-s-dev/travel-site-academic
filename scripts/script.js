function bundlesRedirect() {
  window.location.href = "bundles.html";
}

function travelSort(num) {
  if (num == 1) {
    document.getElementById("caribbean_sort_air").style.display = "none";
    document.getElementById("medellin_sort_air").style.display = "block";
    document.getElementById("caribbean_sort_no_air").style.display = "none";
    document.getElementById("medellin_sort_no_air").style.display = "block";
  } else if (num == 0) {
    document.getElementById("caribbean_sort_air").style.display = "block";
    document.getElementById("medellin_sort_air").style.display = "none";
    document.getElementById("caribbean_sort_no_air").style.display = "block";
    document.getElementById("medellin_sort_no_air").style.display = "none";
  } else {
    document.getElementById("caribbean_sort_air").style.display = "block";
    document.getElementById("medellin_sort_air").style.display = "block";
    document.getElementById("caribbean_sort_no_air").style.display = "none";
    document.getElementById("medellin_sort_no_air").style.display = "none";
  }
}

function search() {
  document.getElementById("caribbean_sort_air").style.display = "inline";
  document.getElementById("medellin_sort_air").style.display = "inline";
  document.getElementById("caribbean_sort_no_air").style.display = "inline";
  document.getElementById("medellin_sort_no_air").style.display = "inline";
  var ele = document.getElementsByName("sort");
  for (var i = 0; i < ele.length; i++) ele[i].checked = false;
}

function signinRedirect() {
  window.location.href = "signup.html";
}

jQuery(document).ready(function ($) {
  $(function () {
    $("#sortable").sortable({
      placeholder: "ui-state-highlight",
    });
    $("#sortable").disableSelection();

    var availableTags = ["Medellin", "Caribbean", "Subscribe", "Refund"];
    $("#tags").autocomplete({
      source: availableTags,
    });

    $("#datepicker").datepicker();
    $("#dialog").dialog();
  });
});

function validate() {
  var email = document.getElementById("email").value;
  var email2 = document.getElementById("email");
  var check = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (check.test(email)) {
    alert("Thank you for subscribing!");
    return true;
  } else {
    email2.style.border = "red solid 2px";
    return false;
  }
}

function validateCreate() {
  var name = document.getElementById("inputFirst").value;
  var name2 = document.getElementById("inputFirst");
  var check = /^[a-zA-Z ]+$/;

  var last = document.getElementById("inputLast").value;
  var last2 = document.getElementById("inputLast");
  var check2 = /^[a-zA-Z ]+$/;

  var email = document.getElementById("inputEmail").value;
  var email2 = document.getElementById("inputEmail");
  var check3 = /^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,4})$/;

  var passw = document.getElementById("inputPassword").value;
  var passw2 = document.getElementById("inputPassword");
  var check4 =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&^])[A-Za-z\d@.#$!%*?&]{5,15}$/;

  var phone = document.getElementById("inputPhone").value;
  var phone2 = document.getElementById("inputPhone");
  var check6 = /[0-9]{3}-[0-9]{3}-[0-9]{4}/;

  var text = document.getElementById("inputText").value;
  var text2 = document.getElementById("inputText");
  var check7 = /^.{1,200}$/;

  if (
    check.test(name) &&
    check2.test(last) &&
    check3.test(email) &&
    check4.test(passw) &&
    check6.test(phone) &&
    check7.test(text)
  ) {
    alert("We are creating your account...");
    return true;
  } else {
    name2.style.border = "red solid 2px";
    last2.style.border = "red solid 2px";
    email2.style.border = "red solid 2px";
    passw2.style.border = "red solid 2px";
    phone2.style.border = "red solid 2px";
    text2.style.border = "red solid 2px";
    return false;
  }
}
