#### PACKAGES ####
library(readxl)
library(dplyr)
library(tidyr)
library(stringr)
library(ggplot2)

#### DATA ####
# assumes this file is in same dir as thesis-data.xlsx
labor_share <- read_excel("thesis-data.xlsx", sheet = "labor-share")
wage_gap <- read_excel("thesis-data.xlsx", sheet = "wage-gap")
devices <- read_excel("thesis-data.xlsx", sheet = "devices")
data <- read_excel("thesis-data.xlsx", sheet = "data")
fig_3 <- read_excel("thesis-data.xlsx", sheet = "fig-3")
fig_5 <- read_excel("thesis-data.xlsx", sheet = "fig-5")

#### LABOR SHARE ####
ggplot(labor_share, aes(x=year, y = labor_share)) + geom_line() +
  geom_point(data = ~ .x %>% filter(year %in% c(1947, 2000, 2016.5)), 
             aes(colour = "red"), shape = 1, size = 3, stroke = 2) +
  geom_text(data = ~ .x %>% filter(year %in% c(1947, 2000, 2016.5)), 
            aes(label = labor_share, vjust = -1, hjust = 1)) +
  
  annotate("segment", x = 2017, y = 65.8, xend = 2022, yend = 65.8) +
  annotate("segment", x = 2017, y = 58.4, xend = 2022, yend = 58.4) +
  annotate("segment", x = 2017, y = 63.9, xend = 2022, yend = 63.9) +
  
  geom_segment(aes(x = 2018, y = 65.8, xend = 2018, yend = 63.9), arrow = arrow(length = unit(.1, "inches"), type = "closed")) +
  geom_segment(aes(x = 2018, y = 63.9, xend = 2018, yend = 58.4), arrow = arrow(length = unit(.1, "inches"), type = "closed")) +
  
  annotate("text", x = 2021.25, y = 64.85, label = "bold(paste('-25%'))", size = 6, parse = TRUE) +
  annotate("text", x = 2021.25, y = 61.15, label = "bold(paste('-75%'))", size = 6, parse = TRUE) +
  
  annotate("text", x = 2024, y = 65.8, label = "italic(paste('1947'))", size = 4, parse = TRUE) +
  annotate("text", x = 2024, y = 63.9, label = "italic(paste('2000'))", size = 4, parse = TRUE) +
  annotate("text", x = 2024, y = 58.4, label = "italic(paste('2016'))", size = 4, parse = TRUE) +
  
  scale_x_continuous(name = "Year",
                     breaks = seq(1947, 2017, 5),
                     minor_breaks = seq(1947, 2017, 1),
                     limits = c(1947, 2024)) +
  
  scale_y_continuous(name = "Labor Share (%)",
                     breaks = seq(54, 68, 2),
                     limits = c(56,66.4)) +
  
  ggtitle("Labor Share of Gross Value-Added Output", subtitle = "Non-farm business sector") +
  
  theme(axis.text = element_text(size = 15),
        axis.text.x = element_text(size = 12),
        axis.title = element_text(size = 18),
        plot.title = element_text(size = 20),
        legend.position = "none",
        text = element_text(family = "Times New Roman"))

#### WAGE GAP ####
ggplot(wage_gap %>% 
         pivot_longer(c(productivity, compensation), names_to = "series", values_to = "percent") %>% 
         mutate(series = str_to_sentence(series) %>% factor(levels = c("Productivity", "Compensation"))),
       aes(x = year, y = percent, colour = series)) + 
    geom_vline(xintercept = 1979, linetype = 3) +
    geom_line(size = 2) + 
    
    geom_point(data = ~ .x %>% filter(year == 2020), size = 4) +
    geom_text(data = ~ .x %>% filter(year == 2020), 
              aes(label = paste0(signif(percent,4), '%'), vjust = -1, parse = TRUE, size = 2, fontface = "bold")) +
    
    annotate("text", x = 1987, y = 5, label = "Index 1979=100", size = 5) +
    annotate("text", x = 1960, y = 185, label = "1948-1979\nProductivity:+118.4%\nCompensation:+107.5%", size = 5) +
    annotate("text", x = 1995, y = 185, label = "1979-2020\nProductivity:+61.8%\nCompensation:+17.5%", size = 5) +
    
    scale_x_continuous(name = "Year",
                       breaks = seq(1950, 2020, 10),
                       # minor_breaks = seq(1947, 2017, 1),
                       limits = c(1948, 2020)) +
    
    scale_y_continuous(name = "Cumulative Change",
                       breaks = seq(0, 200, 50),
                       limits = c(0,200)) +
    
    guides(size = "none",
           colour = guide_legend(title = NULL)) +

    ggtitle("Productivity and Compensation Growth") +
    
    theme(axis.text = element_text(size = 15),
          axis.text.x = element_text(size = 12),
          axis.title = element_text(size = 18),
          plot.title = element_text(size = 20),
          text = element_text(family = "Times New Roman"),
          legend.text = element_text(size = 15),
          legend.position = "bottom")
  
#### DEVICES ####
ggplot(devices %>% 
         pivot_longer(c(iot, non_iot), names_to = "type", values_to = "devices") %>% 
         mutate(type = str_replace(type, "iot", "IoT") %>% str_replace("non_", "Non-")),
       aes(x = year, y = devices, fill = type)) +
  geom_col(position = "dodge") +
  geom_text(aes(group = type, label = devices, angle = 90, hjust = -.2), position = position_dodge(width = 1)) +
  
  scale_x_continuous(name = "Year",
                     breaks = seq(2010, 2025, 1)) +
                     # minor_breaks = seq(1947, 2017, 1),
                     #limits = c(1948, 2020)) +
  
  scale_y_continuous(name = "Active Connections (billions)",
                     breaks = seq(0, 30, 5),
                     limits = c(0,34)) +
  
  guides(fill = guide_legend(title = NULL)) +
  
  ggtitle("Worldwide Device Growth", subtitle = "Active internet connections") +
  
  theme(axis.text = element_text(size = 15),
        axis.text.x = element_text(size = 12),
        axis.title = element_text(size = 18),
        plot.title = element_text(size = 20),
        text = element_text(family = "Times New Roman"),
        legend.text = element_text(size = 15),
        legend.position = "bottom")

#### DATA ####
ggplot(data,
       aes(x = year, y = volume)) +
  geom_col() +
  geom_text(aes(label = volume, vjust = -.2)) +
  
  scale_x_continuous(name = "Year",
                     breaks = seq(2010, 2025, 1)) +
  
  scale_y_continuous(name = "Volume (zetabytes)",
                     breaks = seq(0, 200, 20)) +
  
  guides(fill = guide_legend(title = NULL)) +
  
  ggtitle("Worldwide Data Growth",
          subtitle = "Volume created, captured, copied, and consumed") +
  
  theme(axis.text = element_text(size = 15),
        axis.text.x = element_text(size = 12),
        axis.title = element_text(size = 18),
        plot.title = element_text(size = 20),
        text = element_text(family = "Times New Roman"),
        legend.text = element_text(size = 15),
        legend.position = "top")

#### LABOR DEMAND ####

fig_3_long <- fig_3 %>% 
  rename(`Productivity Effect` = productivity,
         `Ovserved Wage Bill` = wage_bill,
         `Change in Task Content` = task_content_change,
         Reinstatement = reinstatement,
         Displacement = displacement) %>% 
  pivot_longer(2:6)

fig_5_long <- fig_5 %>% 
  rename(`Productivity Effect` = productivity,
         `Ovserved Wage Bill` = wage_bill,
         `Change in Task Content` = task_content_change,
         Reinstatement = reinstatement,
         Displacement = displacement) %>% 
  pivot_longer(2:6)

colors <- c("orange", "grey25", "darkgreen", "red", "blue")

#### FIG-31 ####

ggplot(fig_3_long %>% filter(!(name %in% c("Reinstatement", "Displacement"))),
       aes(x=year, y = value, colour = name, shape = name)) + 
  geom_line() +
  geom_point(size = 2) +
  
  annotate("text", x = 1979, y = 95, label = "italic(paste('Ovserved Wage Bill'))", 
           size = 4, parse = TRUE, colour = "grey25") +
  annotate("text", x = 1982, y = 70, label = "italic(paste('Productivity Effect'))", 
           size = 4, parse = TRUE, colour = "darkgreen") +
  annotate("text", x = 1982, y = 9, label = "italic(paste('Change in Task Content'))", 
           size = 4, parse = TRUE, parse = TRUE, colour = "orange") +
  
  scale_x_continuous(name = "Year",
                     breaks = seq(1947, 1987, 5),
                     minor_breaks = seq(1947, 1987, 1),
                     limits = c(1947, 1987)) +
  
  scale_colour_manual(values = c("orange", "grey25", "darkgreen")) +
  
  scale_y_continuous(name = "Change (%)",
                     breaks = seq(0, 100, 20),
                     limits = c(-5,100)) +
  
  ggtitle("Wage Bill") +
  
  theme(axis.text = element_text(size = 15),
        axis.text.x = element_text(size = 12),
        axis.title = element_text(size = 14),
        plot.title = element_text(size = 16),
        text = element_text(family = "Times New Roman"),
        legend.text = element_text(size = 15),
        legend.position = "none")

#### FIG-32 ####

ggplot(fig_3_long %>% filter((name %in% c("Reinstatement", "Displacement", "Change in Task Content"))),
       aes(x=year, y = value, colour = name, shape = name)) + 
  geom_line() +
  geom_point(size = 2) +
  
  annotate("text", x = 1981, y = -19, label = "italic(paste('Displacement'))", 
           size = 4, parse = TRUE, colour = "red") +
  annotate("text", x = 1981, y = 20, label = "italic(paste('Reinstatement'))", 
           size = 4, parse = TRUE, colour = "blue") +
  annotate("text", x = 1982, y = -3, label = "italic(paste('Change in Task Content'))", 
           size = 4, parse = TRUE, parse = TRUE, colour = "orange") +
  
  scale_x_continuous(name = "Year",
                     breaks = seq(1947, 1987, 5),
                     minor_breaks = seq(1947, 1987, 1),
                     limits = c(1947, 1987)) +
  
  scale_colour_manual(values = c("orange", "red", "blue")) +
  
  scale_y_continuous(name = "Change (%)",
                     breaks = seq(-20, 20, 10),
                     limits = c(-20,20)) +
  
  ggtitle("Change in Labor Task Content") +
  
  theme(axis.text = element_text(size = 15),
        axis.text.x = element_text(size = 12),
        axis.title = element_text(size = 14),
        plot.title = element_text(size = 16),
        text = element_text(family = "Times New Roman"),
        legend.text = element_text(size = 15),
        legend.position = "none")

#### FIG-51 ####

ggplot(fig_5_long %>% filter(!(name %in% c("Reinstatement", "Displacement"))),
       aes(x=year, y = value, colour = name, shape = name)) + 
  geom_line() +
  geom_point(size = 2) +
  
  annotate("text", x = 2010, y = 23, label = "italic(paste('Ovserved Wage Bill'))", 
           size = 4, parse = TRUE, colour = "grey25") +
  annotate("text", x = 2010, y = 43, label = "italic(paste('Productivity Effect'))", 
           size = 4, parse = TRUE, colour = "darkgreen") +
  annotate("text", x = 2012, y = -2, label = "italic(paste('Change in Task Content'))", 
           size = 4, parse = TRUE, parse = TRUE, colour = "orange") +
  
  scale_x_continuous(name = "Year",
                     breaks = seq(1987, 2017, 5),
                     minor_breaks = seq(1987, 2017, 1),
                     limits = c(1987, 2017)) +
  
  scale_colour_manual(values = c("orange", "grey25", "darkgreen")) +
  
  scale_y_continuous(name = "Change (%)",
                     breaks = seq(-10, 40, 10),
                     limits = c(-11,45)) +
  
  ggtitle("Wage Bill") +
  
  theme(axis.text = element_text(size = 15),
        axis.text.x = element_text(size = 12),
        axis.title = element_text(size = 14),
        plot.title = element_text(size = 16),
        text = element_text(family = "Times New Roman"),
        legend.text = element_text(size = 15),
        legend.position = "none")

#### FIG-52 ####

ggplot(fig_5_long %>% filter((name %in% c("Reinstatement", "Displacement", "Change in Task Content"))),
       aes(x=year, y = value, colour = name, shape = name)) + 
  geom_line() +
  geom_point(size = 2) +
  
  annotate("text", x = 2009, y = -21, label = "italic(paste('Displacement'))", 
           size = 4, parse = TRUE, colour = "red") +
  annotate("text", x = 2009, y = 12, label = "italic(paste('Reinstatement'))", 
           size = 4, parse = TRUE, colour = "blue") +
  annotate("text", x = 2014, y = -7, label = "italic(paste('Change in Task Content'))", 
           size = 4, parse = TRUE, parse = TRUE, colour = "orange") +
  
  scale_x_continuous(name = "Year",
                     breaks = seq(1987, 2017, 5),
                     minor_breaks = seq(1987, 2017, 1),
                     limits = c(1987, 2017)) +
  
  scale_colour_manual(values = c("orange", "red", "blue")) +
  
  scale_y_continuous(name = "Change (%)",
                     breaks = seq(-20, 10, 10),
                     limits = c(-22,12)) +
  
  ggtitle("Change in Labor Task Content") +
  
  theme(axis.text = element_text(size = 15),
        axis.text.x = element_text(size = 12),
        axis.title = element_text(size = 14),
        plot.title = element_text(size = 16),
        text = element_text(family = "Times New Roman"),
        legend.text = element_text(size = 15),
        legend.position = "none")

