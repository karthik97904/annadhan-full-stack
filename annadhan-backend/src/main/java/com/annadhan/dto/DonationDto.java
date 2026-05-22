package com.annadhan.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class DonationDto {
    @NotBlank
    private String foodName;

    @NotBlank
    private String quantity;

    private String description;

    @NotBlank
    private String pickupAddress;

    private Double pickupLatitude;

    private Double pickupLongitude;
}
