var app = angular.module("loginApp", []);

app.controller("LoginController", function ($scope) {

    $scope.user = {
        subjects: {}
    };

    $scope.submitted = false;

    $scope.submitForm = function () {
        $scope.submitted = true;
        console.log("User Details:", $scope.user);
    };

});
