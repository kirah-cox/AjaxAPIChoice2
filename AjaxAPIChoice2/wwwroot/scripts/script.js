

$(function () {
    $('#fetchBtn').on('click', function () {
        const holidayInfo = $('#countryCode').val().toLowerCase();

        if (holidayInfo) {
            $.ajax({
                url: `https://date.nager.at/api/v3/publicholidays/2025/${holidayInfo}`,
                method: 'GET',
                success: function (response) {

                    let holidayHtml = '<ul>';
                    $.each(response, function (indexOrKey, value) {
                        const holidayName = value.name;
                        const holidayDate = value.date;

                        holidayHtml += `<li>${holidayName}, ${holidayDate}</li>`;
                    });

                    const holidayData = `
                        <h3>Holidays:</h3>
                        <p>${holidayHtml}</p>
                        `;

                    $('#holidayInfo').html(holidayData);
                },
                error: function () {
                    $('#holidayInfo').html('<p>Country not found. Please try again.</p>');
                }
            });
        } else {
            $('#holidayInfo').html('<p>Please enter a country code.</p>');
        }
    });
});